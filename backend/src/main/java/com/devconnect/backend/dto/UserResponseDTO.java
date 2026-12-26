package com.devconnect.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserResponseDTO {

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

    private Long followers;

    private Long following;

    private Long postsCount;

    private Boolean isFollowing;

    private String connectionStatus;

    private Long connectionId;

    private List<String> commonSkills;

    private Integer matchScore;

}
