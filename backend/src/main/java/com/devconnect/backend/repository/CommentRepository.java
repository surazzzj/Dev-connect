package com.devconnect.backend.repository;

import com.devconnect.backend.entity.Comment;
import com.devconnect.backend.entity.Post;
import com.devconnect.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface CommentRepository extends JpaRepository<Comment, Long> {

    List<Comment> findByPostOrderByCreatedAtDesc(Post post);

    List<Comment> findByPost(Post post);

    long countByPost(Post post);

    Optional<Comment> findByIdAndUser(Long id, User user);
}
