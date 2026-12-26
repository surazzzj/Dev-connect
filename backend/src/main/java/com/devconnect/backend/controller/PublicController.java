package com.devconnect.backend.controller;

import com.devconnect.backend.dto.ProjectDTO;
import com.devconnect.backend.dto.PublicActivityDTO;
import com.devconnect.backend.dto.PublicStatsDTO;
import com.devconnect.backend.entity.ConnectionStatus;
import com.devconnect.backend.entity.Post;
import com.devconnect.backend.entity.Project;
import com.devconnect.backend.entity.User;
import com.devconnect.backend.repository.*;
import com.devconnect.backend.service.ProjectService;
import org.springframework.data.domain.PageRequest;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.time.YearMonth;
import java.time.format.TextStyle;
import java.util.*;

@RestController
@RequestMapping("/api/public")
public class PublicController {

    private final UserRepository userRepository;
    private final ProjectRepository projectRepository;
    private final PostRepository postRepository;
    private final MessageRepository messageRepository;
    private final LikeRepository likeRepository;
    private final ProjectLikeRepository projectLikeRepository;
    private final ConnectionRepository connectionRepository;
    private final ProjectService projectService;

    public PublicController(
            UserRepository userRepository,
            ProjectRepository projectRepository,
            PostRepository postRepository,
            MessageRepository messageRepository,
            LikeRepository likeRepository,
            ProjectLikeRepository projectLikeRepository,
            ConnectionRepository connectionRepository,
            ProjectService projectService) {
        this.userRepository = userRepository;
        this.projectRepository = projectRepository;
        this.postRepository = postRepository;
        this.messageRepository = messageRepository;
        this.likeRepository = likeRepository;
        this.projectLikeRepository = projectLikeRepository;
        this.connectionRepository = connectionRepository;
        this.projectService = projectService;
    }

    @GetMapping("/stats")
    @Transactional(readOnly = true)
    public PublicStatsDTO getPlatformStats() {
        List<User> allUsers = userRepository.findAll();
        List<Post> allPosts = postRepository.findAll();
        List<Project> allProjects = projectRepository.findAll();

        long acceptedConnections = connectionRepository.findAll().stream()
                .filter(c -> c.getStatus() == ConnectionStatus.ACCEPTED)
                .count();

        YearMonth current = YearMonth.now();
        List<PublicStatsDTO.MonthlyMetric> monthly = new ArrayList<>();
        for (int i = 5; i >= 0; i--) {
            YearMonth ym = current.minusMonths(i);
            long devs = allUsers.stream()
                    .filter(u -> u.getCreatedAt() != null && YearMonth.from(u.getCreatedAt()).equals(ym))
                    .count();
            long posts = allPosts.stream()
                    .filter(p -> p.getCreatedAt() != null && YearMonth.from(p.getCreatedAt()).equals(ym))
                    .count();
            long projects = allProjects.stream()
                    .filter(pr -> pr.getCreatedAt() != null && YearMonth.from(pr.getCreatedAt()).equals(ym))
                    .count();
            monthly.add(PublicStatsDTO.MonthlyMetric.builder()
                    .month(ym.getMonth().getDisplayName(TextStyle.SHORT, Locale.ENGLISH))
                    .developers(devs)
                    .posts(posts)
                    .projects(projects)
                    .build());
        }

        return PublicStatsDTO.builder()
                .developersCount(allUsers.size())
                .projectsCount(allProjects.size())
                .postsCount(allPosts.size())
                .messagesCount(messageRepository.count())
                .likesCount(likeRepository.count() + projectLikeRepository.count())
                .connectionsCount(acceptedConnections)
                .monthlyGrowth(monthly)
                .build();
    }

    @GetMapping("/projects/trending")
    @Transactional(readOnly = true)
    public List<ProjectDTO> getTrendingProjects(@RequestParam(defaultValue = "6") int limit) {
        return projectService.getTrendingProjects(limit);
    }

    @GetMapping("/activity")
    @Transactional(readOnly = true)
    public List<PublicActivityDTO> getRecentPublicActivity(@RequestParam(defaultValue = "8") int limit) {
        int max = Math.max(1, Math.min(limit, 20));
        List<PublicActivityDTO> events = new ArrayList<>();

        for (Project pr : projectRepository.findAllByOrderByCreatedAtDesc(PageRequest.of(0, 6))) {
            User owner = pr.getOwner();
            if (owner == null) continue;
            events.add(PublicActivityDTO.builder()
                    .id("project-" + pr.getId())
                    .type("PROJECT")
                    .actorName(owner.getFullName())
                    .actorUsername(owner.getUsername())
                    .actorAvatar(owner.getProfileImage())
                    .title(pr.getTitle())
                    .description("published a new project")
                    .targetPath("/projects")
                    .createdAt(pr.getCreatedAt() != null ? pr.getCreatedAt() : LocalDateTime.now())
                    .build());
        }

        for (Post p : postRepository.findAllByOrderByCreatedAtDesc(PageRequest.of(0, 6)).getContent()) {
            User owner = p.getUser();
            if (owner == null) continue;
            String snippet = p.getCaption() != null && !p.getCaption().isBlank()
                    ? (p.getCaption().length() > 80 ? p.getCaption().substring(0, 80) + "..." : p.getCaption())
                    : "shared a code update";
            events.add(PublicActivityDTO.builder()
                    .id("post-" + p.getId())
                    .type("POST")
                    .actorName(owner.getFullName())
                    .actorUsername(owner.getUsername())
                    .actorAvatar(owner.getProfileImage())
                    .title(snippet)
                    .description("shared a post in the feed")
                    .targetPath("/feed")
                    .createdAt(p.getCreatedAt() != null ? p.getCreatedAt() : LocalDateTime.now())
                    .build());
        }

        userRepository.findAll().stream()
                .filter(u -> u.getCreatedAt() != null)
                .sorted(Comparator.comparing(User::getCreatedAt).reversed())
                .limit(6)
                .forEach(u -> events.add(PublicActivityDTO.builder()
                        .id("join-" + u.getId())
                        .type("JOINED")
                        .actorName(u.getFullName())
                        .actorUsername(u.getUsername())
                        .actorAvatar(u.getProfileImage())
                        .title(u.getRole() != null ? u.getRole() : "Software Developer")
                        .description("joined DevConnect")
                        .targetPath("/profile/" + (u.getUsername() != null ? u.getUsername() : u.getId()))
                        .createdAt(u.getCreatedAt())
                        .build()));

        return events.stream()
                .sorted(Comparator.comparing(PublicActivityDTO::getCreatedAt).reversed())
                .limit(max)
                .toList();
    }
}
