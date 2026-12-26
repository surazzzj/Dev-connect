package com.devconnect.backend.repository;

import com.devconnect.backend.entity.Conversation;
import com.devconnect.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface ConversationRepository extends JpaRepository<Conversation, Long> {

    @Query("""
        SELECT c FROM Conversation c
        WHERE (c.userOne = :a AND c.userTwo = :b)
           OR (c.userOne = :b AND c.userTwo = :a)
    """)
    Optional<Conversation> findBetween(@Param("a") User a, @Param("b") User b);

    @Query("""
        SELECT c FROM Conversation c
        WHERE c.userOne = :user OR c.userTwo = :user
        ORDER BY c.updatedAt DESC
    """)
    List<Conversation> findAllForUser(@Param("user") User user);

}
