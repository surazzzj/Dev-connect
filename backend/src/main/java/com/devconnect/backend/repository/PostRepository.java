package com.devconnect.backend.repository;

import com.devconnect.backend.entity.Post;
import com.devconnect.backend.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface PostRepository extends JpaRepository<Post, Long> {

    List<Post> findByUserIdOrderByCreatedAtDesc(Long userId);

    List<Post> findByUserId(Long userId);

    Optional<Post> findByIdAndUserId(Long postId, Long userId);

    long countByUserId(Long userId);

    Page<Post> findAllByOrderByCreatedAtDesc(Pageable pageable);

    Page<Post> findByUserInOrderByCreatedAtDesc(
            List<User> users,
            Pageable pageable);

}
