package com.devconnect.backend.service.impl;

import com.devconnect.backend.dto.PostRequestDTO;
import com.devconnect.backend.dto.PostResponseDTO;
import com.devconnect.backend.entity.*;
import com.devconnect.backend.exception.BadRequestException;
import com.devconnect.backend.exception.ForbiddenException;
import com.devconnect.backend.exception.ResourceNotFoundException;
import com.devconnect.backend.repository.*;
import com.devconnect.backend.service.CloudinaryService;
import com.devconnect.backend.service.PostService;
import com.devconnect.backend.util.StringListUtils;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;
import java.util.*;

@Service
public class PostServiceImpl implements PostService {

    private final PostRepository postRepository;
    private final UserRepository userRepository;
    private final FollowRepository followRepository;
    private final ConnectionRepository connectionRepository;
    private final LikeRepository likeRepository;
    private final CommentRepository commentRepository;
    private final CloudinaryService cloudinaryService;

    public PostServiceImpl(
            PostRepository postRepository,
            UserRepository userRepository,
            FollowRepository followRepository,
            ConnectionRepository connectionRepository,
            LikeRepository likeRepository,
            CommentRepository commentRepository,
            CloudinaryService cloudinaryService) {
        this.postRepository = postRepository;
        this.userRepository = userRepository;
        this.followRepository = followRepository;
        this.connectionRepository = connectionRepository;
        this.likeRepository = likeRepository;
        this.commentRepository = commentRepository;
        this.cloudinaryService = cloudinaryService;
    }

    private User getCurrentUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !authentication.isAuthenticated()) {
            throw new ResourceNotFoundException("Authenticated user not found");
        }
        return userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
    }

    @Override
    @Transactional
    public PostResponseDTO createPost(
            String caption,
            MultipartFile file,
            String code,
            String language,
            String link,
            String tags) {

        User user = getCurrentUser();
        String imageUrl = null;
        if (file != null && !file.isEmpty()) {
            imageUrl = cloudinaryService.uploadFile(file);
        }

        validateHasContent(caption, imageUrl, code, link);

        Post post = Post.builder()
                .caption(caption != null ? caption.trim() : null)
                .imageUrl(imageUrl)
                .code(code != null && !code.isBlank() ? code : null)
                .language(language != null && !language.isBlank() ? language.trim() : null)
                .link(link != null && !link.isBlank() ? link.trim() : null)
                .tags(tags != null && !tags.isBlank() ? tags.trim() : null)
                .edited(false)
                .createdAt(LocalDateTime.now())
                .user(user)
                .build();

        Post savedPost = postRepository.save(post);
        return mapToResponse(savedPost, user);
    }

    @Override
    @Transactional
    public PostResponseDTO createPostJson(PostRequestDTO request) {
        User user = getCurrentUser();
        validateHasContent(request.getCaption(), request.getImageUrl(), request.getCode(), request.getLink());

        Post post = Post.builder()
                .caption(request.getCaption() != null ? request.getCaption().trim() : null)
                .imageUrl(request.getImageUrl() != null && !request.getImageUrl().isBlank()
                        ? request.getImageUrl().trim() : null)
                .code(request.getCode() != null && !request.getCode().isBlank() ? request.getCode() : null)
                .language(request.getLanguage() != null && !request.getLanguage().isBlank()
                        ? request.getLanguage().trim() : null)
                .link(request.getLink() != null && !request.getLink().isBlank() ? request.getLink().trim() : null)
                .tags(StringListUtils.toCsv(request.getTags()))
                .edited(false)
                .createdAt(LocalDateTime.now())
                .user(user)
                .build();

        Post savedPost = postRepository.save(post);
        return mapToResponse(savedPost, user);
    }

    private void validateHasContent(String caption, String imageUrl, String code, String link) {
        boolean hasCaption = caption != null && !caption.isBlank();
        boolean hasImage = imageUrl != null && !imageUrl.isBlank();
        boolean hasCode = code != null && !code.isBlank();
        boolean hasLink = link != null && !link.isBlank();
        if (!hasCaption && !hasImage && !hasCode && !hasLink) {
            throw new BadRequestException("Post must include text content, an image, code, or a link");
        }
    }

    @Override
    @Transactional(readOnly = true)
    public PostResponseDTO getPostById(Long postId) {
        User currentUser = getCurrentUser();
        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new ResourceNotFoundException("Post not found"));
        return mapToResponse(post, currentUser);
    }

    @Override
    @Transactional(readOnly = true)
    public List<PostResponseDTO> getMyPosts() {
        User user = getCurrentUser();
        return postRepository.findByUserIdOrderByCreatedAtDesc(user.getId())
                .stream()
                .map(p -> mapToResponse(p, user))
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<PostResponseDTO> getPostsByUser(Long userId) {
        User currentUser = getCurrentUser();
        if (!userRepository.existsById(userId)) {
            throw new ResourceNotFoundException("User not found");
        }
        return postRepository.findByUserIdOrderByCreatedAtDesc(userId)
                .stream()
                .map(p -> mapToResponse(p, currentUser))
                .toList();
    }

    @Override
    @Transactional
    public PostResponseDTO updatePost(Long postId, PostRequestDTO request) {
        User user = getCurrentUser();
        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new ResourceNotFoundException("Post not found"));

        if (!post.getUser().getId().equals(user.getId())) {
            throw new ForbiddenException("You can only edit your own posts");
        }

        if (request.getCaption() != null) {
            post.setCaption(request.getCaption().trim());
        }
        if (request.getImageUrl() != null && !request.getImageUrl().isBlank()) {
            post.setImageUrl(request.getImageUrl().trim());
        }
        if (request.getCode() != null) {
            post.setCode(request.getCode().isBlank() ? null : request.getCode());
        }
        if (request.getLanguage() != null) {
            post.setLanguage(request.getLanguage().isBlank() ? null : request.getLanguage().trim());
        }
        if (request.getLink() != null) {
            post.setLink(request.getLink().isBlank() ? null : request.getLink().trim());
        }
        if (request.getTags() != null) {
            post.setTags(StringListUtils.toCsv(request.getTags()));
        }

        validateHasContent(post.getCaption(), post.getImageUrl(), post.getCode(), post.getLink());

        post.setEdited(true);
        post.setUpdatedAt(LocalDateTime.now());

        Post updatedPost = postRepository.save(post);
        return mapToResponse(updatedPost, user);
    }

    @Override
    @Transactional
    public void deletePost(Long postId) {
        User user = getCurrentUser();
        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new ResourceNotFoundException("Post not found"));

        if (!post.getUser().getId().equals(user.getId())) {
            throw new ForbiddenException("You can only delete your own posts");
        }

        postRepository.delete(post);
    }

    @Override
    @Transactional(readOnly = true)
    public Page<PostResponseDTO> getAllPosts(int page, int size) {
        User currentUser = getCurrentUser();
        Pageable pageable = PageRequest.of(Math.max(0, page), Math.max(1, Math.min(size, 50)));
        return postRepository.findAllByOrderByCreatedAtDesc(pageable)
                .map(p -> mapToResponse(p, currentUser));
    }

    @Override
    @Transactional(readOnly = true)
    public Page<PostResponseDTO> getFeed(int page, int size, String filter) {
        User currentUser = getCurrentUser();
        Pageable pageable = PageRequest.of(Math.max(0, page), Math.max(1, Math.min(size, 50)));
        String mode = filter == null ? "for_you" : filter.trim().toLowerCase();

        if ("following".equals(mode) || "connections".equals(mode)) {
            Set<User> feedUsers = new LinkedHashSet<>();
            feedUsers.add(currentUser);

            if ("following".equals(mode)) {
                followRepository.findByFollower(currentUser)
                        .forEach(f -> feedUsers.add(f.getFollowing()));
            }
            connectionRepository.findByUserAndStatus(currentUser, ConnectionStatus.ACCEPTED)
                    .forEach(c -> feedUsers.add(
                            c.getRequester().getId().equals(currentUser.getId())
                                    ? c.getReceiver()
                                    : c.getRequester()));

            return postRepository
                    .findByUserInOrderByCreatedAtDesc(new ArrayList<>(feedUsers), pageable)
                    .map(p -> mapToResponse(p, currentUser));
        }

        if ("trending".equals(mode)) {
            List<PostResponseDTO> sorted = postRepository.findAll().stream()
                    .map(p -> mapToResponse(p, currentUser))
                    .sorted(Comparator.comparingLong((PostResponseDTO p) -> p.getLikesCount() + p.getCommentsCount())
                            .reversed()
                            .thenComparing(PostResponseDTO::getCreatedAt, Comparator.nullsLast(Comparator.reverseOrder())))
                    .toList();

            int start = (int) pageable.getOffset();
            int end = Math.min(start + pageable.getPageSize(), sorted.size());
            List<PostResponseDTO> slice = start >= sorted.size() ? List.of() : sorted.subList(start, end);
            return new PageImpl<>(slice, pageable, sorted.size());
        }

        // Default: "for_you" / "latest" returns all community posts newest first so the feed is rich and dynamic
        return postRepository.findAllByOrderByCreatedAtDesc(pageable)
                .map(p -> mapToResponse(p, currentUser));
    }

    private PostResponseDTO mapToResponse(Post post, User currentUser) {
        long likesCount = likeRepository.countByPost(post);
        long commentsCount = commentRepository.countByPost(post);
        boolean likedByMe = currentUser != null && likeRepository.existsByUserAndPost(currentUser, post);

        return PostResponseDTO.builder()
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
                .userId(post.getUser() != null ? post.getUser().getId() : null)
                .fullName(post.getUser() != null ? post.getUser().getFullName() : "Unknown")
                .authorUsername(post.getUser() != null ? post.getUser().getUsername() : "unknown")
                .authorAvatar(post.getUser() != null ? post.getUser().getProfileImage() : null)
                .authorRole(post.getUser() != null ? post.getUser().getRole() : null)
                .likesCount(likesCount)
                .commentsCount(commentsCount)
                .likedByMe(likedByMe)
                .build();
    }
}
