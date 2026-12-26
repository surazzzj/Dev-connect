package com.devconnect.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.*;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProjectRequestDTO {

    @NotBlank(message = "Project title is required")
    @Size(min = 2, max = 150, message = "Title must be between 2 and 150 characters")
    private String title;

    @NotBlank(message = "Project description is required")
    @Size(max = 3000, message = "Description cannot exceed 3000 characters")
    private String description;

    private List<String> techStack;

    private String thumbnailUrl;

    private String githubUrl;

    private String liveUrl;

}
