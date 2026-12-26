package com.devconnect.backend.service.impl;

import com.devconnect.backend.dto.LikeResponseDTO;
import com.devconnect.backend.entity.Like;
import com.devconnect.backend.entity.NotificationType;
import com.devconnect.backend.entity.Post;
import com.devconnect.backend.entity.User;
import com.devconnect.backend.exception.ResourceNotFoundException;
import com.devconnect.backend.repository.LikeRepository;
import com.devconnect.backend.repository.PostRepository;
import com.devconnect.backend.repository.UserRepository;
import com.devconnect.backend.service.LikeService;
import com.devconnect.backend.service.NotificationService;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class LikeServiceImpl implements LikeService {

    private final LikeRepository likeRepository;
    private final UserRepository userRepository;
    private final PostRepository postRepository;
    private final NotificationService notificationService;

    public LikeServiceImpl(
            LikeRepository likeRepository,
            UserRepository userRepository,
            PostRepository postRepository,
            NotificationService notificationService) {
        this.likeRepository = likeRepository;
        this.userRepository = userRepository;
        this.postRepository = postRepository;
        this.notificationService = notificationService;
    }

    @Override
    @Transactional
    public LikeResponseDTO toggleLike(Long postId) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String email = authentication.getName();

        User currentUser = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new ResourceNotFoundException("Post not found"));

        Like existingLike = likeRepository.findByUserAndPost(currentUser, post).orElse(null);

        boolean liked;
        String message;

        if (existingLike != null) {
            likeRepository.delete(existingLike);
            liked = false;
            message = "Post unliked";
        } else {
            Like like = Like.builder()
                    .user(currentUser)
                    .post(post)
                    .build();
            likeRepository.save(like);
            liked = true;
            message = "Post liked";

            notificationService.createNotification(
                    currentUser,
                    post.getUser(),
                    post,
                    NotificationType.LIKE,
                    currentUser.getFullName() + " liked your post");
        }

        long likesCount = likeRepository.countByPost(post);

        return LikeResponseDTO.builder()
                .liked(liked)
                .likesCount(likesCount)
                .message(message)
                .build();
    }

    @Override
    @Transactional(readOnly = true)
    public long getLikesCount(Long postId) {
        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new ResourceNotFoundException("Post not found"));
        return likeRepository.countByPost(post);
    }
}
