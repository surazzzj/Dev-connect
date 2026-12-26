package com.devconnect.backend.controller;

import com.devconnect.backend.dto.LikeResponseDTO;
import com.devconnect.backend.service.LikeService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/posts")
public class LikeController {

    private final LikeService likeService;

    public LikeController(LikeService likeService) {
        this.likeService = likeService;
    }

    @PostMapping("/{postId}/like")
    public LikeResponseDTO toggleLike(@PathVariable Long postId) {
        return likeService.toggleLike(postId);
    }

    @GetMapping("/{postId}/likes")
    public long getLikesCount(@PathVariable Long postId) {
        return likeService.getLikesCount(postId);
    }
}
