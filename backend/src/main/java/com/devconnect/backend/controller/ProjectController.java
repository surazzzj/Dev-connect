package com.devconnect.backend.controller;

import com.devconnect.backend.dto.LikeResponseDTO;
import com.devconnect.backend.dto.ProjectDTO;
import com.devconnect.backend.dto.ProjectRequestDTO;
import com.devconnect.backend.service.ProjectService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/projects")
public class ProjectController {

    private final ProjectService projectService;

    public ProjectController(ProjectService projectService) {
        this.projectService = projectService;
    }

    @GetMapping
    public List<ProjectDTO> getAllProjects(
            @RequestParam(required = false) String keyword,
            @RequestParam(required = false) String tech,
            @RequestParam(defaultValue = "trending") String sort) {
        return projectService.getAllProjects(keyword, tech, sort);
    }

    @GetMapping("/me")
    public List<ProjectDTO> getMyProjects() {
        return projectService.getMyProjects();
    }

    @GetMapping("/user/{userId}")
    public List<ProjectDTO> getProjectsByUser(@PathVariable Long userId) {
        return projectService.getProjectsByUser(userId);
    }

    @GetMapping("/{id}")
    public ProjectDTO getProjectById(
            @PathVariable Long id,
            @RequestParam(defaultValue = "true") boolean countView) {
        return projectService.getProjectById(id, countView);
    }

    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<ProjectDTO> createProject(@Valid @RequestBody ProjectRequestDTO request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(projectService.createProject(request));
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ProjectDTO> createProjectMultipart(
            @RequestParam String title,
            @RequestParam String description,
            @RequestParam(required = false) String techStack,
            @RequestParam(required = false) String githubUrl,
            @RequestParam(required = false) String liveUrl,
            @RequestParam(required = false) MultipartFile thumbnail) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(projectService.createProjectMultipart(
                        title, description, techStack, githubUrl, liveUrl, thumbnail));
    }

    @PutMapping("/{id}")
    public ProjectDTO updateProject(
            @PathVariable Long id,
            @Valid @RequestBody ProjectRequestDTO request) {
        return projectService.updateProject(id, request);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Object>> deleteProject(@PathVariable Long id) {
        projectService.deleteProject(id);
        return ResponseEntity.ok(Map.of("success", true, "message", "Project deleted"));
    }

    @PostMapping("/{id}/like")
    public LikeResponseDTO toggleLike(@PathVariable Long id) {
        return projectService.toggleLike(id);
    }
}
