package com.devconnect.backend.service;

import com.devconnect.backend.dto.PostRequestDTO;
import com.devconnect.backend.dto.PostResponseDTO;
import org.springframework.data.domain.Page;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface PostService {

    PostResponseDTO createPost(String caption, MultipartFile file, String code, String language, String link, String tags);

    PostResponseDTO createPostJson(PostRequestDTO request);

    PostResponseDTO getPostById(Long postId);

    List<PostResponseDTO> getMyPosts();

    List<PostResponseDTO> getPostsByUser(Long userId);

    PostResponseDTO updatePost(Long postId, PostRequestDTO request);

    void deletePost(Long postId);

    Page<PostResponseDTO> getAllPosts(int page, int size);

    Page<PostResponseDTO> getFeed(int page, int size, String filter);

}
