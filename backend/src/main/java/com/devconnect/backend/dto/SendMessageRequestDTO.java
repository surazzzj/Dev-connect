package com.devconnect.backend.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SendMessageRequestDTO {
    private Long conversationId;
    private Long receiverId;
    private String content;
    private String attachmentUrl;
    private String attachmentType;
}
