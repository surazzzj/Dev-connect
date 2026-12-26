package com.devconnect.backend.service.impl;

import com.devconnect.backend.dto.LikeResponseDTO;
import com.devconnect.backend.dto.ProjectDTO;
import com.devconnect.backend.dto.ProjectRequestDTO;
import com.devconnect.backend.entity.Project;
import com.devconnect.backend.entity.ProjectLike;
import com.devconnect.backend.entity.User;
import com.devconnect.backend.exception.BadRequestException;
import com.devconnect.backend.exception.ForbiddenException;
import com.devconnect.backend.exception.ResourceNotFoundException;
import com.devconnect.backend.repository.ProjectLikeRepository;
import com.devconnect.backend.repository.ProjectRepository;
import com.devconnect.backend.repository.UserRepository;
import com.devconnect.backend.service.CloudinaryService;
import com.devconnect.backend.service.ProjectService;
import com.devconnect.backend.util.StringListUtils;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;
import java.util.Comparator;
import java.util.List;

@Service
public class ProjectServiceImpl implements ProjectService {

    private final ProjectRepository projectRepository;
    private final ProjectLikeRepository projectLikeRepository;
    private final UserRepository userRepository;
    private final CloudinaryService cloudinaryService;

    public ProjectServiceImpl(
            ProjectRepository projectRepository,
            ProjectLikeRepository projectLikeRepository,
            UserRepository userRepository,
            CloudinaryService cloudinaryService) {
        this.projectRepository = projectRepository;
        this.projectLikeRepository = projectLikeRepository;
        this.userRepository = userRepository;
        this.cloudinaryService = cloudinaryService;
    }

    private User getCurrentUserOrNull() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || !auth.isAuthenticated() || "anonymousUser".equals(auth.getPrincipal())) {
            return null;
        }
        return userRepository.findByEmail(auth.getName()).orElse(null);
    }

    private User getCurrentUser() {
        User user = getCurrentUserOrNull();
        if (user == null) {
            throw new ResourceNotFoundException("Authenticated user not found");
        }
        return user;
    }

    @Override
    @Transactional
    public ProjectDTO createProject(ProjectRequestDTO request) {
        User owner = getCurrentUser();
        LocalDateTime now = LocalDateTime.now();

        Project project = Project.builder()
                .title(request.getTitle().trim())
                .description(request.getDescription().trim())
                .techStack(StringListUtils.toCsv(request.getTechStack()))
                .thumbnailUrl(blankToNull(request.getThumbnailUrl()))
                .githubUrl(blankToNull(request.getGithubUrl()))
                .liveUrl(blankToNull(request.getLiveUrl()))
                .viewsCount(0L)
                .owner(owner)
                .createdAt(now)
                .updatedAt(now)
                .build();

        return mapToDTO(projectRepository.save(project), owner);
    }

    @Override
    @Transactional
    public ProjectDTO createProjectMultipart(
            String title,
            String description,
            String techStack,
            String githubUrl,
            String liveUrl,
            MultipartFile thumbnail) {

        if (title == null || title.isBlank()) {
            throw new BadRequestException("Project title is required");
        }
        if (description == null || description.isBlank()) {
            throw new BadRequestException("Project description is required");
        }

        User owner = getCurrentUser();
        String thumbnailUrl = null;
        if (thumbnail != null && !thumbnail.isEmpty()) {
            thumbnailUrl = cloudinaryService.uploadFile(thumbnail);
        }

        LocalDateTime now = LocalDateTime.now();
        Project project = Project.builder()
                .title(title.trim())
                .description(description.trim())
                .techStack(blankToNull(techStack))
                .thumbnailUrl(thumbnailUrl)
                .githubUrl(blankToNull(githubUrl))
                .liveUrl(blankToNull(liveUrl))
                .viewsCount(0L)
                .owner(owner)
                .createdAt(now)
                .updatedAt(now)
                .build();

        return mapToDTO(projectRepository.save(project), owner);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ProjectDTO> getAllProjects(String keyword, String tech, String sort) {
        User viewer = getCurrentUserOrNull();
        String kw = keyword != null ? keyword.trim().toLowerCase() : "";
        String techFilter = tech != null ? tech.trim().toLowerCase() : "";
        String mode = sort != null ? sort.trim().toLowerCase() : "trending";

        List<ProjectDTO> list = projectRepository.findAllByOrderByCreatedAtDesc().stream()
                .filter(p -> {
                    if (!kw.isEmpty()) {
                        boolean match = p.getTitle().toLowerCase().contains(kw)
                                || p.getDescription().toLowerCase().contains(kw)
                                || (p.getTechStack() != null && p.getTechStack().toLowerCase().contains(kw))
                                || (p.getOwner() != null && p.getOwner().getFullName().toLowerCase().contains(kw));
                        if (!match) return false;
                    }
                    if (!techFilter.isEmpty() && !"all".equals(techFilter)) {
                        return p.getTechStack() != null && p.getTechStack().toLowerCase().contains(techFilter);
                    }
                    return true;
                })
                .map(p -> mapToDTO(p, viewer))
                .toList();

        if ("likes".equals(mode)) {
            return list.stream()
                    .sorted(Comparator.comparingLong(ProjectDTO::getLikesCount).reversed()
                            .thenComparing(ProjectDTO::getCreatedAt, Comparator.nullsLast(Comparator.reverseOrder())))
                    .toList();
        }
        if ("trending".equals(mode)) {
            return list.stream()
                    .sorted(Comparator.comparingLong((ProjectDTO p) -> p.getLikesCount() * 3L + p.getViewsCount())
                            .reversed()
                            .thenComparing(ProjectDTO::getCreatedAt, Comparator.nullsLast(Comparator.reverseOrder())))
                    .toList();
        }
        return list;
    }

    @Override
    @Transactional(readOnly = true)
    public List<ProjectDTO> getTrendingProjects(int limit) {
        int max = Math.max(1, Math.min(limit, 24));
        return getAllProjects(null, null, "trending").stream().limit(max).toList();
    }

    @Override
    @Transactional
    public ProjectDTO getProjectById(Long id, boolean incrementView) {
        User viewer = getCurrentUserOrNull();
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found"));

        if (incrementView && (viewer == null || !project.getOwner().getId().equals(viewer.getId()))) {
            project.setViewsCount(project.getViewsCount() + 1);
            project = projectRepository.save(project);
        }

        return mapToDTO(project, viewer);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ProjectDTO> getMyProjects() {
        User owner = getCurrentUser();
        return projectRepository.findByOwnerIdOrderByCreatedAtDesc(owner.getId())
                .stream()
                .map(p -> mapToDTO(p, owner))
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<ProjectDTO> getProjectsByUser(Long userId) {
        User viewer = getCurrentUserOrNull();
        return projectRepository.findByOwnerIdOrderByCreatedAtDesc(userId)
                .stream()
                .map(p -> mapToDTO(p, viewer))
                .toList();
    }

    @Override
    @Transactional
    public ProjectDTO updateProject(Long id, ProjectRequestDTO request) {
        User owner = getCurrentUser();
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found"));

        if (!project.getOwner().getId().equals(owner.getId())) {
            throw new ForbiddenException("You can only edit your own projects");
        }

        project.setTitle(request.getTitle().trim());
        project.setDescription(request.getDescription().trim());
        if (request.getTechStack() != null) {
            project.setTechStack(StringListUtils.toCsv(request.getTechStack()));
        }
        if (request.getThumbnailUrl() != null && !request.getThumbnailUrl().isBlank()) {
            project.setThumbnailUrl(request.getThumbnailUrl().trim());
        }
        if (request.getGithubUrl() != null) {
            project.setGithubUrl(blankToNull(request.getGithubUrl()));
        }
        if (request.getLiveUrl() != null) {
            project.setLiveUrl(blankToNull(request.getLiveUrl()));
        }
        project.setUpdatedAt(LocalDateTime.now());

        return mapToDTO(projectRepository.save(project), owner);
    }

    @Override
    @Transactional
    public void deleteProject(Long id) {
        User owner = getCurrentUser();
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found"));

        if (!project.getOwner().getId().equals(owner.getId())) {
            throw new ForbiddenException("You can only delete your own projects");
        }

        projectRepository.delete(project);
    }

    @Override
    @Transactional
    public LikeResponseDTO toggleLike(Long id) {
        User user = getCurrentUser();
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project not found"));

        ProjectLike existing = projectLikeRepository.findByUserAndProject(user, project).orElse(null);
        boolean liked;
        String message;

        if (existing != null) {
            projectLikeRepository.delete(existing);
            liked = false;
            message = "Project unliked";
        } else {
            projectLikeRepository.save(ProjectLike.builder().user(user).project(project).build());
            liked = true;
            message = "Project liked";
        }

        long count = projectLikeRepository.countByProject(project);
        return LikeResponseDTO.builder()
                .liked(liked)
                .likesCount(count)
                .message(message)
                .build();
    }

    private ProjectDTO mapToDTO(Project project, User viewer) {
        User owner = project.getOwner();
        long likesCount = projectLikeRepository.countByProject(project);
        boolean likedByMe = viewer != null && projectLikeRepository.existsByUserAndProject(viewer, project);
        boolean isOwner = viewer != null && owner != null && owner.getId().equals(viewer.getId());

        return ProjectDTO.builder()
                .id(project.getId())
                .title(project.getTitle())
                .description(project.getDescription())
                .techStack(StringListUtils.toList(project.getTechStack()))
                .thumbnailUrl(project.getThumbnailUrl())
                .githubUrl(project.getGithubUrl())
                .liveUrl(project.getLiveUrl())
                .viewsCount(project.getViewsCount())
                .likesCount(likesCount)
                .likedByMe(likedByMe)
                .isOwner(isOwner)
                .ownerId(owner != null ? owner.getId() : null)
                .ownerName(owner != null ? owner.getFullName() : "Developer")
                .ownerUsername(owner != null ? owner.getUsername() : "developer")
                .ownerAvatar(owner != null ? owner.getProfileImage() : null)
                .ownerRole(owner != null ? owner.getRole() : null)
                .createdAt(project.getCreatedAt())
                .updatedAt(project.getUpdatedAt())
                .build();
    }

    private String blankToNull(String value) {
        return (value == null || value.isBlank()) ? null : value.trim();
    }
}
