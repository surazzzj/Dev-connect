package com.devconnect.backend.repository;

import com.devconnect.backend.entity.Conversation;
import com.devconnect.backend.entity.Message;
import com.devconnect.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface MessageRepository extends JpaRepository<Message, Long> {

    List<Message> findByConversationOrderByCreatedAtAsc(Conversation conversation);

    Optional<Message> findTopByConversationOrderByCreatedAtDesc(Conversation conversation);

    long countByConversationAndSenderNotAndIsReadFalse(Conversation conversation, User user);

    @Query("""
        SELECT COUNT(m) FROM Message m
        WHERE (m.conversation.userOne = :user OR m.conversation.userTwo = :user)
          AND m.sender <> :user
          AND m.isRead = false
    """)
    long countTotalUnreadForUser(@Param("user") User user);

    @Modifying
    @Query("""
        UPDATE Message m
        SET m.isRead = true
        WHERE m.conversation = :conversation
          AND m.sender <> :user
          AND m.isRead = false
    """)
    int markConversationAsRead(@Param("conversation") Conversation conversation, @Param("user") User user);

}
