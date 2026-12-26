package com.devconnect.backend.repository;

import com.devconnect.backend.entity.Follow;
import com.devconnect.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface FollowRepository extends JpaRepository<Follow, Long> {

    Optional<Follow> findByFollowerAndFollowing(User follower, User following);

    List<Follow> findByFollower(User follower);

    List<Follow> findByFollowing(User following);

    long countByFollowingId(Long followingId);

    long countByFollowerId(Long followerId);

}