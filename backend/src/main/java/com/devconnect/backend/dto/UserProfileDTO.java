package com.devconnect.backend.dto;

import lombok.*;

import java.time.LocalDateTime;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserProfileDTO {

    private Long id;

    private String fullName;

    private String username;

    private String email;

    private String bio;

    private String role;

    private String company;

    private String profileImage;

    private String coverImage;

    private String location;

    private List<String> skills;

    private String githubUrl;

    private String linkedinUrl;

    private String portfolioUrl;

    private String website;

    private Boolean availableForWork;

    private LocalDateTime createdAt;

    private long followers;

    private long following;

    private long postsCount;

    private long connectionsCount;

    private long likesReceived;

    private boolean isFollowing;

    private boolean isOwnProfile;

    private String connectionStatus;

    private Long connectionId;

}
