package com.devconnect.backend.service.impl;

import com.devconnect.backend.dto.*;
import com.devconnect.backend.entity.*;
import com.devconnect.backend.exception.ConflictException;
import com.devconnect.backend.exception.EmailAlreadyExistsException;
import com.devconnect.backend.exception.ForbiddenException;
import com.devconnect.backend.exception.ResourceNotFoundException;
import com.devconnect.backend.repository.*;
import com.devconnect.backend.service.CloudinaryService;
import com.devconnect.backend.service.UserService;
import com.devconnect.backend.util.StringListUtils;
import org.springframework.data.domain.PageRequest;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.*;

@Service
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder;
    private final FollowRepository followRepository;
    private final PostRepository postRepository;
    private final LikeRepository likeRepository;
    private final CommentRepository commentRepository;
    private final ConnectionRepository connectionRepository;
    private final NotificationRepository notificationRepository;
    private final ProjectRepository projectRepository;
    private final CloudinaryService cloudinaryService;

    public UserServiceImpl(
            UserRepository userRepository,
            BCryptPasswordEncoder passwordEncoder,
            FollowRepository followRepository,
            PostRepository postRepository,
            LikeRepository likeRepository,
            CommentRepository commentRepository,
            ConnectionRepository connectionRepository,
            NotificationRepository notificationRepository,
            ProjectRepository projectRepository,
            CloudinaryService cloudinaryService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.followRepository = followRepository;
        this.postRepository = postRepository;
        this.likeRepository = likeRepository;
        this.commentRepository = commentRepository;
        this.connectionRepository = connectionRepository;
        this.notificationRepository = notificationRepository;
        this.projectRepository = projectRepository;
        this.cloudinaryService = cloudinaryService;
    }

    private User getAuthenticatedUserOrNull() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || !auth.isAuthenticated() || "anonymousUser".equals(auth.getPrincipal())) {
            return null;
        }
        return userRepository.findByEmail(auth.getName()).orElse(null);
    }

    private User getAuthenticatedUser() {
        User user = getAuthenticatedUserOrNull();
        if (user == null) {
            throw new ResourceNotFoundException("Authenticated user not found");
        }
        return user;
    }

    private String generateUniqueUsername(String preferred, String fallbackEmail) {
        String baseSource = (preferred != null && !preferred.isBlank())
                ? preferred
                : fallbackEmail.split("@")[0];
        String base = StringListUtils.slugifyUsername(baseSource);
        String candidate = base;
        int suffix = 1;
        while (userRepository.existsByUsername(candidate)) {
            candidate = base + suffix;
            suffix++;
        }
        return candidate;
    }

    @Override
    @Transactional
    public UserResponseDTO registerUser(UserRequestDTO request) {
        String email = request.getEmail().trim().toLowerCase();

        if (userRepository.existsByEmail(email)) {
            throw new EmailAlreadyExistsException("Email is already registered.");
        }

        String username = generateUniqueUsername(
                request.getUsername() != null && !request.getUsername().isBlank()
                        ? request.getUsername()
                        : request.getFullName(),
                email);

        User user = User.builder()
                .fullName(request.getFullName().trim())
                .username(username)
                .email(email)
                .password(passwordEncoder.encode(request.getPassword()))
                .bio(request.getBio())
                .role(request.getRole() != null && !request.getRole().isBlank()
                        ? request.getRole().trim()
                        : "Software Developer")
                .company(request.getCompany())
                .location(request.getLocation())
                .skills(request.getSkills())
                .githubUrl(request.getGithubUrl())
                .linkedinUrl(request.getLinkedinUrl())
                .portfolioUrl(request.getPortfolioUrl())
                .website(request.getWebsite())
                .availableForWork(true)
                .createdAt(LocalDateTime.now())
                .build();

        User savedUser = userRepository.save(user);
        return mapToBasicResponse(savedUser);
    }

    @Override
    @Transactional(readOnly = true)
    public List<UserResponseDTO> getAllUsers() {
        User currentUser = getAuthenticatedUserOrNull();
        return userRepository.findAll()
                .stream()
                .map(user -> mapToEnrichedResponse(user, currentUser))
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public UserResponseDTO getUserById(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));
        return mapToEnrichedResponse(user, getAuthenticatedUserOrNull());
    }

    @Override
    @Transactional
    public void deleteUser(Long id) {
        User currentUser = getAuthenticatedUser();
        if (!currentUser.getId().equals(id)) {
            throw new ForbiddenException("You can only delete your own account");
        }
        userRepository.delete(currentUser);
    }

    @Override
    @Transactional(readOnly = true)
    public UserResponseDTO getCurrentUser() {
        return mapToEnrichedResponse(getAuthenticatedUser(), null);
    }

    @Override
    @Transactional
    public UserResponseDTO updateCurrentUser(UserProfileUpdateDTO request) {
        User user = getAuthenticatedUser();

        if (request.getFullName() != null && !request.getFullName().isBlank()) {
            user.setFullName(request.getFullName().trim());
        }
        if (request.getUsername() != null && !request.getUsername().isBlank()) {
            String slug = StringListUtils.slugifyUsername(request.getUsername());
            if (!slug.equals(user.getUsername()) && userRepository.existsByUsername(slug)) {
                throw new ConflictException("Username is already taken");
            }
            user.setUsername(slug);
        }
        if (request.getBio() != null) {
            user.setBio(request.getBio().trim());
        }
        if (request.getRole() != null) {
            user.setRole(request.getRole().trim());
        }
        if (request.getCompany() != null) {
            user.setCompany(request.getCompany().trim());
        }
        if (request.getLocation() != null) {
            user.setLocation(request.getLocation().trim());
        }
        if (request.getProfileImage() != null) {
            user.setProfileImage(request.getProfileImage().trim());
        }
        if (request.getCoverImage() != null) {
            user.setCoverImage(request.getCoverImage().trim());
        }
        if (request.getSkills() != null) {
            user.setSkills(StringListUtils.toCsv(request.getSkills()));
        }
        if (request.getGithubUrl() != null) {
            user.setGithubUrl(request.getGithubUrl().trim());
        }
        if (request.getLinkedinUrl() != null) {
            user.setLinkedinUrl(request.getLinkedinUrl().trim());
        }
        if (request.getPortfolioUrl() != null) {
            user.setPortfolioUrl(request.getPortfolioUrl().trim());
        }
        if (request.getWebsite() != null) {
            user.setWebsite(request.getWebsite().trim());
        }
        if (request.getAvailableForWork() != null) {
            user.setAvailableForWork(request.getAvailableForWork());
        }

        User updatedUser = userRepository.save(user);
        return mapToEnrichedResponse(updatedUser, updatedUser);
    }

    @Override
    @Transactional
    public UserResponseDTO updateAvatar(MultipartFile file) {
        User user = getAuthenticatedUser();
        String url = cloudinaryService.uploadFile(file);
        user.setProfileImage(url);
        User updated = userRepository.save(user);
        return mapToEnrichedResponse(updated, updated);
    }

    @Override
    @Transactional(readOnly = true)
    public List<UserResponseDTO> searchUsers(String keyword) {
        User currentUser = getAuthenticatedUserOrNull();
        List<User> users = (keyword == null || keyword.isBlank())
                ? userRepository.findAll()
                : userRepository.searchDevelopers(keyword.trim());

        return users.stream()
                .map(user -> mapToEnrichedResponse(user, currentUser))
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<UserResponseDTO> getSuggestedUsers(int limit) {
        User currentUser = getAuthenticatedUser();
        int max = Math.max(1, Math.min(limit, 50));

        Set<String> mySkillsLower = new HashSet<>();
        for (String s : StringListUtils.toList(currentUser.getSkills())) {
            mySkillsLower.add(s.toLowerCase());
        }

        return userRepository.findAll().stream()
                .filter(u -> !u.getId().equals(currentUser.getId()))
                .map(u -> {
                    UserResponseDTO dto = mapToEnrichedResponse(u, currentUser);
                    List<String> shared = StringListUtils.toList(u.getSkills()).stream()
                            .filter(s -> mySkillsLower.contains(s.toLowerCase()))
                            .toList();
                    int score = mySkillsLower.isEmpty()
                            ? 0
                            : (int) Math.round((shared.size() * 100.0) / Math.max(1, mySkillsLower.size()));
                    dto.setCommonSkills(shared);
                    dto.setMatchScore(Math.min(100, score));
                    return dto;
                })
                .sorted(Comparator
                        .comparingInt((UserResponseDTO u) -> "CONNECTED".equals(u.getConnectionStatus()) ? 1 : 0)
                        .thenComparing(Comparator.comparingInt((UserResponseDTO u) -> u.getMatchScore() != null ? u.getMatchScore() : 0).reversed())
                        .thenComparing(Comparator.comparingLong((UserResponseDTO u) -> u.getPostsCount() != null ? u.getPostsCount() : 0L).reversed()))
                .limit(max)
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public UserProfileDTO getUserProfile(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));
        return buildProfileDTO(user, getAuthenticatedUserOrNull());
    }

    @Override
    @Transactional(readOnly = true)
    public UserProfileDTO getUserProfileByUsername(String username) {
        User currentUser = getAuthenticatedUserOrNull();
        Optional<User> byUsername = userRepository.findByUsername(username);
        User user;
        if (byUsername.isPresent()) {
            user = byUsername.get();
        } else {
            try {
                Long id = Long.parseLong(username);
                user = userRepository.findById(id)
                        .orElseThrow(() -> new ResourceNotFoundException("Developer not found"));
            } catch (NumberFormatException ex) {
                throw new ResourceNotFoundException("Developer not found: " + username);
            }
        }
        return buildProfileDTO(user, currentUser);
    }

    @Override
    @Transactional(readOnly = true)
    public UserProfileDTO getMyProfile() {
        User currentUser = getAuthenticatedUser();
        return buildProfileDTO(currentUser, currentUser);
    }

    @Override
    @Transactional(readOnly = true)
    public DashboardDTO getDashboard() {
        User currentUser = getAuthenticatedUser();

        long postsCount = postRepository.countByUserId(currentUser.getId());
        long projectsCount = projectRepository.countByOwnerId(currentUser.getId());
        long connectionsCount = connectionRepository.countAcceptedConnections(currentUser.getId());
        long pendingIncomingCount = connectionRepository.countByReceiverAndStatus(currentUser, ConnectionStatus.PENDING);
        long pendingSentCount = connectionRepository.countByRequesterAndStatus(currentUser, ConnectionStatus.PENDING);
        long followersCount = followRepository.countByFollowingId(currentUser.getId());
        long followingCount = followRepository.countByFollowerId(currentUser.getId());
        long likesReceived = likeRepository.countLikesReceivedByUserId(currentUser.getId());
        long unreadNotifications = notificationRepository.countByReceiverAndIsReadFalse(currentUser);

        List<PostResponseDTO> recentPosts = postRepository
                .findAllByOrderByCreatedAtDesc(PageRequest.of(0, 5))
                .getContent()
                .stream()
                .map(post -> PostResponseDTO.builder()
                        .id(post.getId())
                        .caption(post.getCaption())
                        .imageUrl(post.getImageUrl())
                        .code(post.getCode())
                        .language(post.getLanguage())
                        .link(post.getLink())
                        .tags(StringListUtils.toList(post.getTags()))
                        .edited(Boolean.TRUE.equals(post.getEdited()))
                        .createdAt(post.getCreatedAt())
                        .updatedAt(post.getUpdatedAt())
                        .userId(post.getUser().getId())
                        .fullName(post.getUser().getFullName())
                        .authorUsername(post.getUser().getUsername())
                        .authorAvatar(post.getUser().getProfileImage())
                        .authorRole(post.getUser().getRole())
                        .likesCount(likeRepository.countByPost(post))
                        .commentsCount(commentRepository.countByPost(post))
                        .likedByMe(likeRepository.existsByUserAndPost(currentUser, post))
                        .build())
                .toList();

        List<NotificationResponseDTO> recentActivity = notificationRepository
                .findByReceiverOrderByCreatedAtDesc(currentUser)
                .stream()
                .limit(6)
                .map(n -> NotificationResponseDTO.builder()
                        .id(n.getId())
                        .senderId(n.getSender() != null ? n.getSender().getId() : null)
                        .senderName(n.getSender() != null ? n.getSender().getFullName() : "DevConnect")
                        .senderAvatar(n.getSender() != null ? n.getSender().getProfileImage() : null)
                        .postId(n.getPost() != null ? n.getPost().getId() : null)
                        .message(n.getMessage())
                        .type(n.getType().name())
                        .isRead(n.isRead())
                        .createdAt(n.getCreatedAt())
                        .build())
                .toList();

        List<UserResponseDTO> suggested = getSuggestedUsers(4);

        return DashboardDTO.builder()
                .user(mapToEnrichedResponse(currentUser, currentUser))
                .postsCount(postsCount)
                .projectsCount(projectsCount)
                .connectionsCount(connectionsCount)
                .pendingIncomingCount(pendingIncomingCount)
                .pendingSentCount(pendingSentCount)
                .followersCount(followersCount)
                .followingCount(followingCount)
                .likesReceived(likesReceived)
                .unreadNotifications(unreadNotifications)
                .recentPosts(recentPosts)
                .recentActivity(recentActivity)
                .suggestedDevelopers(suggested)
                .build();
    }

    @Override
    @Transactional(readOnly = true)
    public DeveloperJourneyDTO getDeveloperJourney() {
        User currentUser = getAuthenticatedUser();
        List<Post> myPosts = postRepository.findByUserId(currentUser.getId());
        List<Project> myProjects = projectRepository.findByOwnerIdOrderByCreatedAtDesc(currentUser.getId());
        long commentsCount = commentRepository.findAll().stream()
                .filter(c -> c.getUser() != null && c.getUser().getId().equals(currentUser.getId()))
                .count();
        long connectionsCount = connectionRepository.countAcceptedConnections(currentUser.getId());

        Map<LocalDate, Integer> dailyCounts = new HashMap<>();
        for (Post p : myPosts) {
            if (p.getCreatedAt() != null) {
                dailyCounts.merge(p.getCreatedAt().toLocalDate(), 1, Integer::sum);
            }
        }
        for (Project pr : myProjects) {
            if (pr.getCreatedAt() != null) {
                dailyCounts.merge(pr.getCreatedAt().toLocalDate(), 1, Integer::sum);
            }
        }

        LocalDate today = LocalDate.now();
        List<DeveloperJourneyDTO.DailyActivity> heatmap = new ArrayList<>();
        int activeDays = 0;
        for (int i = 83; i >= 0; i--) {
            LocalDate day = today.minusDays(i);
            int count = dailyCounts.getOrDefault(day, 0);
            if (count > 0) activeDays++;
            heatmap.add(DeveloperJourneyDTO.DailyActivity.builder()
                    .date(day.toString())
                    .count(count)
                    .build());
        }

        int streak = 0;
        LocalDate cursor = dailyCounts.containsKey(today) ? today : today.minusDays(1);
        while (dailyCounts.getOrDefault(cursor, 0) > 0) {
            streak++;
            cursor = cursor.minusDays(1);
        }

        long totalContributions = myPosts.size() + myProjects.size() + commentsCount;

        List<DeveloperJourneyDTO.Achievement> achievements = List.of(
                DeveloperJourneyDTO.Achievement.builder()
                        .id("first-post")
                        .title("First Post")
                        .description("Share your first update in the community feed")
                        .unlocked(!myPosts.isEmpty())
                        .build(),
                DeveloperJourneyDTO.Achievement.builder()
                        .id("project-shipper")
                        .title("Project Shipper")
                        .description("Publish your first project in the showcase")
                        .unlocked(!myProjects.isEmpty())
                        .build(),
                DeveloperJourneyDTO.Achievement.builder()
                        .id("network-builder")
                        .title("Network Builder")
                        .description("Connect with at least 3 developers")
                        .unlocked(connectionsCount >= 3)
                        .build(),
                DeveloperJourneyDTO.Achievement.builder()
                        .id("active-contributor")
                        .title("Active Contributor")
                        .description("Complete 5+ posts, projects, or comments")
                        .unlocked(totalContributions >= 5)
                        .build()
        );

        return DeveloperJourneyDTO.builder()
                .currentStreak(streak)
                .activeDays(activeDays)
                .totalContributions(totalContributions)
                .projectsCount(myProjects.size())
                .postsCount(myPosts.size())
                .commentsCount(commentsCount)
                .connectionsCount(connectionsCount)
                .heatmap(heatmap)
                .achievements(achievements)
                .build();
    }

    private UserProfileDTO buildProfileDTO(User user, User currentUser) {
        long followers = followRepository.countByFollowingId(user.getId());
        long following = followRepository.countByFollowerId(user.getId());
        long postsCount = postRepository.countByUserId(user.getId());
        long connectionsCount = connectionRepository.countAcceptedConnections(user.getId());
        long likesReceived = likeRepository.countLikesReceivedByUserId(user.getId());

        boolean isOwn = currentUser != null && currentUser.getId().equals(user.getId());
        boolean isFollowing = currentUser != null && !isOwn
                && followRepository.findByFollowerAndFollowing(currentUser, user).isPresent();

        ConnectionStatusDTO connStatus = resolveConnectionStatus(currentUser, user);

        return UserProfileDTO.builder()
                .id(user.getId())
                .fullName(user.getFullName())
                .username(user.getUsername())
                .email(user.getEmail())
                .bio(user.getBio())
                .role(user.getRole())
                .company(user.getCompany())
                .profileImage(user.getProfileImage())
                .coverImage(user.getCoverImage())
                .location(user.getLocation())
                .skills(StringListUtils.toList(user.getSkills()))
                .githubUrl(user.getGithubUrl())
                .linkedinUrl(user.getLinkedinUrl())
                .portfolioUrl(user.getPortfolioUrl())
                .website(user.getWebsite())
                .availableForWork(Boolean.TRUE.equals(user.getAvailableForWork()))
                .createdAt(user.getCreatedAt())
                .followers(followers)
                .following(following)
                .postsCount(postsCount)
                .connectionsCount(connectionsCount)
                .likesReceived(likesReceived)
                .isFollowing(isFollowing)
                .isOwnProfile(isOwn)
                .connectionStatus(connStatus.getStatus())
                .connectionId(connStatus.getConnectionId())
                .build();
    }

    private ConnectionStatusDTO resolveConnectionStatus(User currentUser, User targetUser) {
        if (currentUser == null || currentUser.getId().equals(targetUser.getId())) {
            return ConnectionStatusDTO.builder().status("NONE").build();
        }
        Optional<Connection> existing = connectionRepository.findBetween(currentUser, targetUser);
        if (existing.isEmpty()) {
            return ConnectionStatusDTO.builder().status("NONE").build();
        }
        Connection conn = existing.get();
        if (conn.getStatus() == ConnectionStatus.ACCEPTED) {
            return ConnectionStatusDTO.builder().status("CONNECTED").connectionId(conn.getId()).build();
        }
        if (conn.getStatus() == ConnectionStatus.PENDING) {
            String dir = conn.getRequester().getId().equals(currentUser.getId())
                    ? "PENDING_SENT"
                    : "PENDING_RECEIVED";
            return ConnectionStatusDTO.builder().status(dir).connectionId(conn.getId()).build();
        }
        return ConnectionStatusDTO.builder().status("NONE").build();
    }

    @Override
    public UserResponseDTO mapToBasicResponse(User user) {
        return UserResponseDTO.builder()
                .id(user.getId())
                .fullName(user.getFullName())
                .username(user.getUsername())
                .email(user.getEmail())
                .bio(user.getBio())
                .role(user.getRole())
                .company(user.getCompany())
                .profileImage(user.getProfileImage())
                .coverImage(user.getCoverImage())
                .location(user.getLocation())
                .skills(StringListUtils.toList(user.getSkills()))
                .githubUrl(user.getGithubUrl())
                .linkedinUrl(user.getLinkedinUrl())
                .portfolioUrl(user.getPortfolioUrl())
                .website(user.getWebsite())
                .availableForWork(Boolean.TRUE.equals(user.getAvailableForWork()))
                .createdAt(user.getCreatedAt())
                .followers(followRepository.countByFollowingId(user.getId()))
                .following(followRepository.countByFollowerId(user.getId()))
                .postsCount(postRepository.countByUserId(user.getId()))
                .build();
    }

    private UserResponseDTO mapToEnrichedResponse(User user, User currentUser) {
        UserResponseDTO dto = mapToBasicResponse(user);
        if (currentUser != null && !currentUser.getId().equals(user.getId())) {
            boolean isFollowing = followRepository.findByFollowerAndFollowing(currentUser, user).isPresent();
            ConnectionStatusDTO connStatus = resolveConnectionStatus(currentUser, user);
            dto.setIsFollowing(isFollowing);
            dto.setConnectionStatus(connStatus.getStatus());
            dto.setConnectionId(connStatus.getConnectionId());
        } else {
            dto.setIsFollowing(false);
            dto.setConnectionStatus("NONE");
        }
        return dto;
    }
}
