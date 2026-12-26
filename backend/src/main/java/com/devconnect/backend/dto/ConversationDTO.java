package com.devconnect.backend.dto;

import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ConversationDTO {
    private Long id;
    private UserResponseDTO participant;
    private String lastMessage;
    private String lastMessageAttachmentType;
    private Long lastMessageSenderId;
    private LocalDateTime lastMessageTime;
    private long unreadCount;
    private LocalDateTime updatedAt;
}
