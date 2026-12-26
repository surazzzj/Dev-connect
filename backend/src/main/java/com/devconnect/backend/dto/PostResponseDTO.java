package com.devconnect.backend.dto;

import lombok.*;

import java.time.LocalDateTime;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PostResponseDTO {

    private Long id;

    private String caption;

    private String imageUrl;

    private String code;

    private String language;

    private String link;

    private List<String> tags;

    private Boolean edited;

    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

    private Long userId;

    private String fullName;

    private String authorUsername;

    private String authorAvatar;

    private String authorRole;

    private long likesCount;

    private long commentsCount;

    private boolean likedByMe;

}
