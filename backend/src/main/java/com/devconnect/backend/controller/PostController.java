package com.devconnect.backend.controller;

import com.devconnect.backend.dto.PostRequestDTO;
import com.devconnect.backend.dto.PostResponseDTO;
import com.devconnect.backend.service.PostService;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/posts")
public class PostController {

    private final PostService postService;

    public PostController(PostService postService) {
        this.postService = postService;
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<PostResponseDTO> createPostMultipart(
            @RequestParam(required = false) String caption,
            @RequestParam(required = false) MultipartFile file,
            @RequestParam(required = false) String code,
            @RequestParam(required = false) String language,
            @RequestParam(required = false) String link,
            @RequestParam(required = false) String tags) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(postService.createPost(caption, file, code, language, link, tags));
    }

    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<PostResponseDTO> createPostJson(@RequestBody PostRequestDTO request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(postService.createPostJson(request));
    }

    @GetMapping
    public Page<PostResponseDTO> getAllPosts(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size) {
        return postService.getAllPosts(page, size);
    }

    @GetMapping("/feed")
    public Page<PostResponseDTO> getFeed(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(defaultValue = "for_you") String filter) {
        return postService.getFeed(page, size, filter);
    }

    @GetMapping("/me")
    public List<PostResponseDTO> getMyPosts() {
        return postService.getMyPosts();
    }

    @GetMapping("/user/{userId}")
    public List<PostResponseDTO> getPostsByUser(@PathVariable Long userId) {
        return postService.getPostsByUser(userId);
    }

    @GetMapping("/{postId}")
    public PostResponseDTO getPostById(@PathVariable Long postId) {
        return postService.getPostById(postId);
    }

    @PutMapping("/{postId}")
    public PostResponseDTO updatePost(
            @PathVariable Long postId,
            @RequestBody PostRequestDTO request) {
        return postService.updatePost(postId, request);
    }

    @DeleteMapping("/{postId}")
    public ResponseEntity<Map<String, Object>> deletePost(@PathVariable Long postId) {
        postService.deletePost(postId);
        return ResponseEntity.ok(Map.of("success", true, "message", "Post deleted successfully"));
    }

}
