package com.devconnect.backend.service;

import com.devconnect.backend.dto.LikeResponseDTO;
import com.devconnect.backend.dto.ProjectDTO;
import com.devconnect.backend.dto.ProjectRequestDTO;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface ProjectService {

    ProjectDTO createProject(ProjectRequestDTO request);

    ProjectDTO createProjectMultipart(
            String title,
            String description,
            String techStack,
            String githubUrl,
            String liveUrl,
            MultipartFile thumbnail);

    List<ProjectDTO> getAllProjects(String keyword, String tech, String sort);

    List<ProjectDTO> getTrendingProjects(int limit);

    ProjectDTO getProjectById(Long id, boolean incrementView);

    List<ProjectDTO> getMyProjects();

    List<ProjectDTO> getProjectsByUser(Long userId);

    ProjectDTO updateProject(Long id, ProjectRequestDTO request);

    void deleteProject(Long id);

    LikeResponseDTO toggleLike(Long id);

}
