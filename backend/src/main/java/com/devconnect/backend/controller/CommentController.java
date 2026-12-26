package com.devconnect.backend.controller;

import com.devconnect.backend.dto.CommentRequestDTO;
import com.devconnect.backend.dto.CommentResponseDTO;
import com.devconnect.backend.service.CommentService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class CommentController {

    private final CommentService commentService;

    public CommentController(CommentService commentService) {
        this.commentService = commentService;
    }

    @PostMapping("/api/posts/{postId}/comments")
    public CommentResponseDTO addComment(
            @PathVariable Long postId,
            @Valid @RequestBody CommentRequestDTO request) {

        return commentService.addComment(postId, request);
    }

    @GetMapping("/api/posts/{postId}/comments")
    public List<CommentResponseDTO> getComments(
            @PathVariable Long postId) {

        return commentService.getComments(postId);
    }

    @PutMapping("/api/comments/{commentId}")
    public CommentResponseDTO updateComment(
            @PathVariable Long commentId,
            @Valid @RequestBody CommentRequestDTO request) {

        return commentService.updateComment(commentId, request);
    }

    @DeleteMapping("/api/comments/{commentId}")
    public void deleteComment(
            @PathVariable Long commentId) {

        commentService.deleteComment(commentId);
    }
}