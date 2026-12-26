package com.devconnect.backend.controller;

import com.devconnect.backend.dto.UserResponseDTO;
import com.devconnect.backend.service.FollowService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/users")
public class FollowController {

    private final FollowService followService;

    public FollowController(FollowService followService) {
        this.followService = followService;
    }

    @PostMapping("/{userId}/follow")
    public ResponseEntity<Map<String, Object>> followUser(@PathVariable Long userId) {
        followService.followUser(userId);
        return ResponseEntity.ok(Map.of("success", true, "following", true, "message", "User followed successfully"));
    }

    @DeleteMapping("/{userId}/unfollow")
    public ResponseEntity<Map<String, Object>> unfollowUser(@PathVariable Long userId) {
        followService.unfollowUser(userId);
        return ResponseEntity.ok(Map.of("success", true, "following", false, "message", "User unfollowed successfully"));
    }

    @GetMapping("/{userId}/follow-status")
    public Map<String, Boolean> getFollowStatus(@PathVariable Long userId) {
        return Map.of("following", followService.isFollowing(userId));
    }

    @GetMapping("/{userId}/followers")
    public List<UserResponseDTO> getFollowers(@PathVariable Long userId) {
        return followService.getFollowers(userId);
    }

    @GetMapping("/{userId}/following")
    public List<UserResponseDTO> getFollowing(@PathVariable Long userId) {
        return followService.getFollowing(userId);
    }
}
