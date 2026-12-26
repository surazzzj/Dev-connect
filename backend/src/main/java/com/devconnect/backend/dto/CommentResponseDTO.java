package com.devconnect.backend.dto;

import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CommentResponseDTO {

    private Long id;

    private String content;

    private Long userId;

    private String fullName;

    private String authorUsername;

    private String authorAvatar;

    private Long postId;

    private LocalDateTime createdAt;
}
