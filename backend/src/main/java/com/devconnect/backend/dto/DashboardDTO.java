package com.devconnect.backend.dto;

import lombok.*;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DashboardDTO {
    private UserResponseDTO user;
    private long postsCount;
    private long projectsCount;
    private long connectionsCount;
    private long pendingIncomingCount;
    private long pendingSentCount;
    private long followersCount;
    private long followingCount;
    private long likesReceived;
    private long unreadNotifications;
    private List<PostResponseDTO> recentPosts;
    private List<NotificationResponseDTO> recentActivity;
    private List<UserResponseDTO> suggestedDevelopers;
}
