package com.devconnect.backend.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class NotificationResponseDTO {

    private Long id;

    private String senderName;

    private Long senderId;

    private String senderAvatar;

    private Long postId;

    private String message;

    private String type;

    @JsonProperty("isRead")
    private boolean isRead;

    private LocalDateTime createdAt;

}
