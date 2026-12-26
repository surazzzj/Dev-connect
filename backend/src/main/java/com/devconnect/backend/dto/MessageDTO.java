package com.devconnect.backend.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MessageDTO {
    private Long id;
    private Long conversationId;
    private Long senderId;
    private String senderName;
    private String senderUsername;
    private String senderAvatar;
    private String content;
    private String attachmentUrl;
    private String attachmentType;
    @JsonProperty("isRead")
    private boolean isRead;
    private LocalDateTime createdAt;
}
