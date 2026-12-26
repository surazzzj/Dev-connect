package com.devconnect.backend.repository;

import com.devconnect.backend.entity.Connection;
import com.devconnect.backend.entity.ConnectionStatus;
import com.devconnect.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface ConnectionRepository extends JpaRepository<Connection, Long> {

    @Query("""
        SELECT c FROM Connection c
        WHERE (c.requester = :userA AND c.receiver = :userB)
           OR (c.requester = :userB AND c.receiver = :userA)
    """)
    Optional<Connection> findBetween(@Param("userA") User userA, @Param("userB") User userB);

    @Query("""
        SELECT c FROM Connection c
        WHERE (c.requester = :user OR c.receiver = :user)
          AND c.status = :status
        ORDER BY c.updatedAt DESC
    """)
    List<Connection> findByUserAndStatus(@Param("user") User user, @Param("status") ConnectionStatus status);

    @Query("""
        SELECT COUNT(c) FROM Connection c
        WHERE (c.requester.id = :userId OR c.receiver.id = :userId)
          AND c.status = 'ACCEPTED'
    """)
    long countAcceptedConnections(@Param("userId") Long userId);

    List<Connection> findByReceiverAndStatusOrderByCreatedAtDesc(User receiver, ConnectionStatus status);

    List<Connection> findByRequesterAndStatusOrderByCreatedAtDesc(User requester, ConnectionStatus status);

    long countByReceiverAndStatus(User receiver, ConnectionStatus status);

    long countByRequesterAndStatus(User requester, ConnectionStatus status);

}
