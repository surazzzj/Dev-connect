package com.devconnect.backend.service.impl;

import com.devconnect.backend.dto.ConversationDTO;
import com.devconnect.backend.dto.MessageDTO;
import com.devconnect.backend.dto.SendMessageRequestDTO;
import com.devconnect.backend.entity.Conversation;
import com.devconnect.backend.entity.Message;
import com.devconnect.backend.entity.User;
import com.devconnect.backend.exception.BadRequestException;
import com.devconnect.backend.exception.ForbiddenException;
import com.devconnect.backend.exception.ResourceNotFoundException;
import com.devconnect.backend.repository.ConversationRepository;
import com.devconnect.backend.repository.MessageRepository;
import com.devconnect.backend.repository.UserRepository;
import com.devconnect.backend.service.CloudinaryService;
import com.devconnect.backend.service.MessageService;
import com.devconnect.backend.service.UserService;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
public class MessageServiceImpl implements MessageService {

    private final ConversationRepository conversationRepository;
    private final MessageRepository messageRepository;
    private final UserRepository userRepository;
    private final UserService userService;
    private final CloudinaryService cloudinaryService;
    private final SimpMessagingTemplate messagingTemplate;

    public MessageServiceImpl(
            ConversationRepository conversationRepository,
            MessageRepository messageRepository,
            UserRepository userRepository,
            UserService userService,
            CloudinaryService cloudinaryService,
            SimpMessagingTemplate messagingTemplate) {
        this.conversationRepository = conversationRepository;
        this.messageRepository = messageRepository;
        this.userRepository = userRepository;
        this.userService = userService;
        this.cloudinaryService = cloudinaryService;
        this.messagingTemplate = messagingTemplate;
    }

    private User getCurrentUser() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || !auth.isAuthenticated()) {
            throw new ResourceNotFoundException("Authenticated user not found");
        }
        return userRepository.findByEmail(auth.getName())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
    }

    private void assertParticipant(Conversation conversation, User user) {
        boolean isMember = conversation.getUserOne().getId().equals(user.getId())
                || conversation.getUserTwo().getId().equals(user.getId());
        if (!isMember) {
            throw new ForbiddenException("You do not have access to this conversation");
        }
    }

    private Conversation createOrderedConversation(User a, User b) {
        User first = a.getId() < b.getId() ? a : b;
        User second = a.getId() < b.getId() ? b : a;
        LocalDateTime now = LocalDateTime.now();
        return conversationRepository.save(
                Conversation.builder()
                        .userOne(first)
                        .userTwo(second)
                        .createdAt(now)
                        .updatedAt(now)
                        .build()
        );
    }

    @Override
    @Transactional(readOnly = true)
    public List<ConversationDTO> getMyConversations() {
        User currentUser = getCurrentUser();
        return conversationRepository.findAllForUser(currentUser)
                .stream()
                .map(c -> mapConversation(c, currentUser))
                .toList();
    }

    @Override
    @Transactional
    public ConversationDTO getOrCreateConversation(Long otherUserId) {
        User currentUser = getCurrentUser();
        if (currentUser.getId().equals(otherUserId)) {
            throw new BadRequestException("You cannot start a conversation with yourself");
        }

        User other = userRepository.findById(otherUserId)
                .orElseThrow(() -> new ResourceNotFoundException("Developer not found"));

        Conversation conversation = conversationRepository.findBetween(currentUser, other)
                .orElseGet(() -> createOrderedConversation(currentUser, other));

        return mapConversation(conversation, currentUser);
    }

    @Override
    @Transactional
    public List<MessageDTO> getConversationMessages(Long conversationId) {
        User currentUser = getCurrentUser();
        Conversation conversation = conversationRepository.findById(conversationId)
                .orElseThrow(() -> new ResourceNotFoundException("Conversation not found"));

        assertParticipant(conversation, currentUser);
        messageRepository.markConversationAsRead(conversation, currentUser);

        return messageRepository.findByConversationOrderByCreatedAtAsc(conversation)
                .stream()
                .map(this::mapMessage)
                .toList();
    }

    @Override
    @Transactional
    public MessageDTO sendMessage(SendMessageRequestDTO request) {
        User sender = getCurrentUser();

        String text = request.getContent() != null ? request.getContent().trim() : "";
        String attachmentUrl = request.getAttachmentUrl() != null ? request.getAttachmentUrl().trim() : "";
        if (text.isEmpty() && attachmentUrl.isEmpty()) {
            throw new BadRequestException("Message must contain text or an attachment");
        }

        Conversation conversation;
        if (request.getConversationId() != null) {
            conversation = conversationRepository.findById(request.getConversationId())
                    .orElseThrow(() -> new ResourceNotFoundException("Conversation not found"));
            assertParticipant(conversation, sender);
        } else if (request.getReceiverId() != null) {
            if (sender.getId().equals(request.getReceiverId())) {
                throw new BadRequestException("You cannot send a message to yourself");
            }
            User receiver = userRepository.findById(request.getReceiverId())
                    .orElseThrow(() -> new ResourceNotFoundException("Recipient not found"));
            conversation = conversationRepository.findBetween(sender, receiver)
                    .orElseGet(() -> createOrderedConversation(sender, receiver));
        } else {
            throw new BadRequestException("Either conversationId or receiverId is required");
        }

        LocalDateTime now = LocalDateTime.now();
        Message message = Message.builder()
                .conversation(conversation)
                .sender(sender)
                .content(text.isEmpty() ? null : text)
                .attachmentUrl(attachmentUrl.isEmpty() ? null : attachmentUrl)
                .attachmentType(attachmentUrl.isEmpty() ? null :
                        (request.getAttachmentType() != null && !request.getAttachmentType().isBlank()
                                ? request.getAttachmentType().trim() : "IMAGE"))
                .isRead(false)
                .createdAt(now)
                .build();

        Message saved = messageRepository.save(message);

        conversation.setUpdatedAt(now);
        conversationRepository.save(conversation);

        MessageDTO dto = mapMessage(saved);

        // Broadcast to real-time subscribers safely (never fail HTTP persistence if broker errors)
        try {
            messagingTemplate.convertAndSend("/topic/conversations/" + conversation.getId(), dto);
            User recipient = conversation.getUserOne().getId().equals(sender.getId())
                    ? conversation.getUserTwo()
                    : conversation.getUserOne();
            messagingTemplate.convertAndSend("/topic/users/" + recipient.getId() + "/messages", dto);
        } catch (Exception ignored) {
        }

        return dto;
    }

    @Override
    public Map<String, String> uploadAttachment(MultipartFile file) {
        String url = cloudinaryService.uploadFile(file);
        return Map.of("url", url, "type", "IMAGE");
    }

    @Override
    @Transactional
    public void markConversationRead(Long conversationId) {
        User currentUser = getCurrentUser();
        Conversation conversation = conversationRepository.findById(conversationId)
                .orElseThrow(() -> new ResourceNotFoundException("Conversation not found"));
        assertParticipant(conversation, currentUser);
        messageRepository.markConversationAsRead(conversation, currentUser);
    }

    @Override
    @Transactional(readOnly = true)
    public long getUnreadCount() {
        return messageRepository.countTotalUnreadForUser(getCurrentUser());
    }

    @Override
    @Transactional
    public void deleteMessage(Long messageId) {
        User currentUser = getCurrentUser();
        Message message = messageRepository.findById(messageId)
                .orElseThrow(() -> new ResourceNotFoundException("Message not found"));
        if (!message.getSender().getId().equals(currentUser.getId())) {
            throw new ForbiddenException("You can only delete your own messages");
        }
        messageRepository.delete(message);
    }

    @Override
    @Transactional
    public void deleteConversation(Long conversationId) {
        User currentUser = getCurrentUser();
        Conversation conversation = conversationRepository.findById(conversationId)
                .orElseThrow(() -> new ResourceNotFoundException("Conversation not found"));
        assertParticipant(conversation, currentUser);
        conversationRepository.delete(conversation);
    }

    private ConversationDTO mapConversation(Conversation conversation, User currentUser) {
        User other = conversation.getUserOne().getId().equals(currentUser.getId())
                ? conversation.getUserTwo()
                : conversation.getUserOne();

        Optional<Message> latestOpt = messageRepository.findTopByConversationOrderByCreatedAtDesc(conversation);
        long unread = messageRepository.countByConversationAndSenderNotAndIsReadFalse(conversation, currentUser);

        String preview = latestOpt.map(m -> {
            if (m.getContent() != null && !m.getContent().isBlank()) return m.getContent();
            if (m.getAttachmentUrl() != null) return "Sent an image";
            return "";
        }).orElse("");

        return ConversationDTO.builder()
                .id(conversation.getId())
                .participant(userService.mapToBasicResponse(other))
                .lastMessage(preview)
                .lastMessageAttachmentType(latestOpt.map(Message::getAttachmentType).orElse(null))
                .lastMessageSenderId(latestOpt.map(m -> m.getSender().getId()).orElse(null))
                .lastMessageTime(latestOpt.map(Message::getCreatedAt).orElse(conversation.getUpdatedAt()))
                .unreadCount(unread)
                .updatedAt(conversation.getUpdatedAt())
                .build();
    }

    private MessageDTO mapMessage(Message message) {
        User sender = message.getSender();
        return MessageDTO.builder()
                .id(message.getId())
                .conversationId(message.getConversation().getId())
                .senderId(sender.getId())
                .senderName(sender.getFullName())
                .senderUsername(sender.getUsername())
                .senderAvatar(sender.getProfileImage())
                .content(message.getContent())
                .attachmentUrl(message.getAttachmentUrl())
                .attachmentType(message.getAttachmentType())
                .isRead(message.isRead())
                .createdAt(message.getCreatedAt())
                .build();
    }
}
