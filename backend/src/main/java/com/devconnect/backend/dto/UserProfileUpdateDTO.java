package com.devconnect.backend.dto;

import jakarta.validation.constraints.Size;
import lombok.Data;

import java.util.List;

@Data
public class UserProfileUpdateDTO {

    @Size(min = 2, max = 100, message = "Full name must be between 2 and 100 characters")
    private String fullName;

    @Size(min = 3, max = 40, message = "Username must be between 3 and 40 characters")
    private String username;

    @Size(max = 1000, message = "Bio cannot exceed 1000 characters")
    private String bio;

    private String role;

    private String company;

    private String location;

    private String profileImage;

    private String coverImage;

    private List<String> skills;

    private String githubUrl;

    private String linkedinUrl;

    private String portfolioUrl;

    private String website;

    private Boolean availableForWork;
}
