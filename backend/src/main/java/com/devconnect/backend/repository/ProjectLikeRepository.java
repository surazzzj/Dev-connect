package com.devconnect.backend.repository;

import com.devconnect.backend.entity.Project;
import com.devconnect.backend.entity.ProjectLike;
import com.devconnect.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ProjectLikeRepository extends JpaRepository<ProjectLike, Long> {

    Optional<ProjectLike> findByUserAndProject(User user, Project project);

    boolean existsByUserAndProject(User user, Project project);

    long countByProject(Project project);

}
