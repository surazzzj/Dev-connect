package com.devconnect.backend.repository;

import com.devconnect.backend.entity.Notification;
import com.devconnect.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface NotificationRepository extends JpaRepository<Notification, Long> {

    List<Notification> findByReceiverOrderByCreatedAtDesc(User receiver);

    Optional<Notification> findByIdAndReceiver(Long id, User receiver);

    long countByReceiverAndIsReadFalse(User receiver);

    void deleteByReceiver(User receiver);

}
