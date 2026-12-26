package com.devconnect.backend.dto;

import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PublicActivityDTO {

    private String id;
    private String type; // JOINED, POST, PROJECT
    private String actorName;
    private String actorUsername;
    private String actorAvatar;
    private String title;
    private String description;
    private String targetPath;
    private LocalDateTime createdAt;

}
