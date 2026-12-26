package com.devconnect.backend.service;

import com.devconnect.backend.dto.NotificationResponseDTO;
import com.devconnect.backend.entity.NotificationType;
import com.devconnect.backend.entity.Post;
import com.devconnect.backend.entity.User;

import java.util.List;

public interface NotificationService {

    void createNotification(
            User sender,
            User receiver,
            Post post,
            NotificationType type,
            String message);

    List<NotificationResponseDTO> getMyNotifications();

    long getUnreadCount();

    NotificationResponseDTO markAsRead(Long notificationId);

    void markAllAsRead();

    void deleteNotification(Long notificationId);

    void clearAll();

}
