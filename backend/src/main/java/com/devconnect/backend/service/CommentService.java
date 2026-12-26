package com.devconnect.backend.service;

import com.devconnect.backend.dto.CommentRequestDTO;
import com.devconnect.backend.dto.CommentResponseDTO;

import java.util.List;

public interface CommentService {

    CommentResponseDTO addComment(Long postId, CommentRequestDTO request);

    List<CommentResponseDTO> getComments(Long postId);

    CommentResponseDTO updateComment(Long commentId, CommentRequestDTO request);

    void deleteComment(Long commentId);

}