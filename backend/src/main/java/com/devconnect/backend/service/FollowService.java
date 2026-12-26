package com.devconnect.backend.service;

import com.devconnect.backend.dto.UserResponseDTO;

import java.util.List;

public interface FollowService {

    void followUser(Long userId);

    void unfollowUser(Long userId);

    boolean isFollowing(Long userId);

    List<UserResponseDTO> getFollowers(Long userId);

    List<UserResponseDTO> getFollowing(Long userId);

}
