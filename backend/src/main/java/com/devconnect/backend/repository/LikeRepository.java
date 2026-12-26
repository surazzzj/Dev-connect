package com.devconnect.backend.repository;

import com.devconnect.backend.entity.Like;
import com.devconnect.backend.entity.Post;
import com.devconnect.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;

public interface LikeRepository extends JpaRepository<Like, Long> {

    Optional<Like> findByUserAndPost(User user, Post post);

    boolean existsByUserAndPost(User user, Post post);

    long countByPost(Post post);

    @Query("SELECT COUNT(l) FROM Like l WHERE l.post.user.id = :userId")
    long countLikesReceivedByUserId(@Param("userId") Long userId);

}
