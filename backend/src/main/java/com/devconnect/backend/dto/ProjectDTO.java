package com.devconnect.backend.dto;

import lombok.*;

import java.time.LocalDateTime;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProjectDTO {

    private Long id;
    private String title;
    private String description;
    private List<String> techStack;
    private String thumbnailUrl;
    private String githubUrl;
    private String liveUrl;
    private long viewsCount;
    private long likesCount;
    private boolean likedByMe;
    private boolean isOwner;
    private Long ownerId;
    private String ownerName;
    private String ownerUsername;
    private String ownerAvatar;
    private String ownerRole;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

}
