package com.devconnect.backend.service.impl;

import com.devconnect.backend.dto.NotificationResponseDTO;
import com.devconnect.backend.entity.Notification;
import com.devconnect.backend.entity.NotificationType;
import com.devconnect.backend.entity.Post;
import com.devconnect.backend.entity.User;
import com.devconnect.backend.exception.ResourceNotFoundException;
import com.devconnect.backend.repository.NotificationRepository;
import com.devconnect.backend.repository.UserRepository;
import com.devconnect.backend.service.NotificationService;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class NotificationServiceImpl implements NotificationService {

    private final NotificationRepository notificationRepository;
    private final UserRepository userRepository;

    public NotificationServiceImpl(
            NotificationRepository notificationRepository,
            UserRepository userRepository) {
        this.notificationRepository = notificationRepository;
        this.userRepository = userRepository;
    }

    private User getCurrentUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        return userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
    }

    @Override
    @Transactional
    public void createNotification(
            User sender,
            User receiver,
            Post post,
            NotificationType type,
            String message) {

        if (sender == null || receiver == null || sender.getId().equals(receiver.getId())) {
            return;
        }

        Notification notification = Notification.builder()
                .sender(sender)
                .receiver(receiver)
                .post(post)
                .type(type)
                .message(message)
                .isRead(false)
                .createdAt(LocalDateTime.now())
                .build();

        notificationRepository.save(notification);
    }

    @Override
    @Transactional(readOnly = true)
    public List<NotificationResponseDTO> getMyNotifications() {
        User currentUser = getCurrentUser();
        return notificationRepository
                .findByReceiverOrderByCreatedAtDesc(currentUser)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public long getUnreadCount() {
        return notificationRepository.countByReceiverAndIsReadFalse(getCurrentUser());
    }

    @Override
    @Transactional
    public NotificationResponseDTO markAsRead(Long notificationId) {
        User currentUser = getCurrentUser();
        Notification notification = notificationRepository
                .findByIdAndReceiver(notificationId, currentUser)
                .orElseThrow(() -> new ResourceNotFoundException("Notification not found"));
        notification.setRead(true);
        return mapToResponse(notificationRepository.save(notification));
    }

    @Override
    @Transactional
    public void markAllAsRead() {
        User currentUser = getCurrentUser();
        List<Notification> notifications = notificationRepository.findByReceiverOrderByCreatedAtDesc(currentUser);
        notifications.forEach(n -> n.setRead(true));
        notificationRepository.saveAll(notifications);
    }

    @Override
    @Transactional
    public void deleteNotification(Long notificationId) {
        User currentUser = getCurrentUser();
        Notification notification = notificationRepository
                .findByIdAndReceiver(notificationId, currentUser)
                .orElseThrow(() -> new ResourceNotFoundException("Notification not found"));
        notificationRepository.delete(notification);
    }

    @Override
    @Transactional
    public void clearAll() {
        User currentUser = getCurrentUser();
        notificationRepository.deleteByReceiver(currentUser);
    }

    private NotificationResponseDTO mapToResponse(Notification notification) {
        return NotificationResponseDTO.builder()
                .id(notification.getId())
                .senderId(notification.getSender() != null ? notification.getSender().getId() : null)
                .senderName(notification.getSender() != null ? notification.getSender().getFullName() : "DevConnect")
                .senderAvatar(notification.getSender() != null ? notification.getSender().getProfileImage() : null)
                .postId(notification.getPost() != null ? notification.getPost().getId() : null)
                .message(notification.getMessage())
                .type(notification.getType().name())
                .isRead(notification.isRead())
                .createdAt(notification.getCreatedAt())
                .build();
    }
}
