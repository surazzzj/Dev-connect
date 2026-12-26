package com.devconnect.backend.service.impl;

import com.devconnect.backend.dto.UserResponseDTO;
import com.devconnect.backend.entity.Follow;
import com.devconnect.backend.entity.NotificationType;
import com.devconnect.backend.entity.User;
import com.devconnect.backend.exception.BadRequestException;
import com.devconnect.backend.exception.ConflictException;
import com.devconnect.backend.exception.ResourceNotFoundException;
import com.devconnect.backend.repository.FollowRepository;
import com.devconnect.backend.repository.UserRepository;
import com.devconnect.backend.service.FollowService;
import com.devconnect.backend.service.NotificationService;
import com.devconnect.backend.service.UserService;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class FollowServiceImpl implements FollowService {

    private final FollowRepository followRepository;
    private final UserRepository userRepository;
    private final NotificationService notificationService;
    private final UserService userService;

    public FollowServiceImpl(
            FollowRepository followRepository,
            UserRepository userRepository,
            NotificationService notificationService,
            UserService userService) {
        this.followRepository = followRepository;
        this.userRepository = userRepository;
        this.notificationService = notificationService;
        this.userService = userService;
    }

    private User getCurrentUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        return userRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new ResourceNotFoundException("Current user not found"));
    }

    @Override
    @Transactional
    public void followUser(Long userId) {
        User currentUser = getCurrentUser();
        User targetUser = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Target user not found"));

        if (currentUser.getId().equals(targetUser.getId())) {
            throw new BadRequestException("You cannot follow yourself");
        }

        boolean alreadyFollowing = followRepository
                .findByFollowerAndFollowing(currentUser, targetUser)
                .isPresent();

        if (alreadyFollowing) {
            throw new ConflictException("You are already following this user");
        }

        Follow follow = Follow.builder()
                .follower(currentUser)
                .following(targetUser)
                .followedAt(LocalDateTime.now())
                .build();

        followRepository.save(follow);

        notificationService.createNotification(
                currentUser,
                targetUser,
                null,
                NotificationType.FOLLOW,
                currentUser.getFullName() + " started following you");
    }

    @Override
    @Transactional
    public void unfollowUser(Long userId) {
        User currentUser = getCurrentUser();
        User targetUser = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Target user not found"));

        Follow follow = followRepository
                .findByFollowerAndFollowing(currentUser, targetUser)
                .orElseThrow(() -> new ResourceNotFoundException("Follow relationship not found"));

        followRepository.delete(follow);
    }

    @Override
    @Transactional(readOnly = true)
    public boolean isFollowing(Long userId) {
        User currentUser = getCurrentUser();
        User targetUser = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return followRepository.findByFollowerAndFollowing(currentUser, targetUser).isPresent();
    }

    @Override
    @Transactional(readOnly = true)
    public List<UserResponseDTO> getFollowers(Long userId) {
        User targetUser = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return followRepository.findByFollowing(targetUser).stream()
                .map(f -> userService.mapToBasicResponse(f.getFollower()))
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<UserResponseDTO> getFollowing(Long userId) {
        User targetUser = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return followRepository.findByFollower(targetUser).stream()
                .map(f -> userService.mapToBasicResponse(f.getFollowing()))
                .toList();
    }
}
