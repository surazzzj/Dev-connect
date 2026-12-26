package com.devconnect.backend.service;

import com.devconnect.backend.dto.ConversationDTO;
import com.devconnect.backend.dto.MessageDTO;
import com.devconnect.backend.dto.SendMessageRequestDTO;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;

public interface MessageService {

    List<ConversationDTO> getMyConversations();

    ConversationDTO getOrCreateConversation(Long otherUserId);

    List<MessageDTO> getConversationMessages(Long conversationId);

    MessageDTO sendMessage(SendMessageRequestDTO request);

    Map<String, String> uploadAttachment(MultipartFile file);

    void markConversationRead(Long conversationId);

    long getUnreadCount();

    void deleteMessage(Long messageId);

    void deleteConversation(Long conversationId);

}
