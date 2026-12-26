package com.devconnect.backend.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(
    name = "project_likes",
    uniqueConstraints = {
        @UniqueConstraint(columnNames = {"user_id", "project_id"})
    }
)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProjectLike {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "project_id", nullable = false)
    private Project project;

}
