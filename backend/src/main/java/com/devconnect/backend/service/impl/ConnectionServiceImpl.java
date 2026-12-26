package com.devconnect.backend.service.impl;

import com.devconnect.backend.dto.ConnectionResponseDTO;
import com.devconnect.backend.dto.ConnectionStatusDTO;
import com.devconnect.backend.entity.Connection;
import com.devconnect.backend.entity.ConnectionStatus;
import com.devconnect.backend.entity.NotificationType;
import com.devconnect.backend.entity.User;
import com.devconnect.backend.exception.BadRequestException;
import com.devconnect.backend.exception.ConflictException;
import com.devconnect.backend.exception.ForbiddenException;
import com.devconnect.backend.exception.ResourceNotFoundException;
import com.devconnect.backend.repository.ConnectionRepository;
import com.devconnect.backend.repository.UserRepository;
import com.devconnect.backend.service.ConnectionService;
import com.devconnect.backend.service.NotificationService;
import com.devconnect.backend.service.UserService;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class ConnectionServiceImpl implements ConnectionService {

    private final ConnectionRepository connectionRepository;
    private final UserRepository userRepository;
    private final NotificationService notificationService;
    private final UserService userService;

    public ConnectionServiceImpl(
            ConnectionRepository connectionRepository,
            UserRepository userRepository,
            NotificationService notificationService,
            UserService userService) {
        this.connectionRepository = connectionRepository;
        this.userRepository = userRepository;
        this.notificationService = notificationService;
        this.userService = userService;
    }

    private User getCurrentUser() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        return userRepository.findByEmail(auth.getName())
                .orElseThrow(() -> new ResourceNotFoundException("Authenticated user not found"));
    }

    @Override
    @Transactional
    public ConnectionResponseDTO sendRequest(Long receiverId) {
        User requester = getCurrentUser();
        User receiver = userRepository.findById(receiverId)
                .orElseThrow(() -> new ResourceNotFoundException("Developer not found"));

        if (requester.getId().equals(receiver.getId())) {
            throw new BadRequestException("You cannot send a connection request to yourself");
        }

        Optional<Connection> existingOpt = connectionRepository.findBetween(requester, receiver);
        if (existingOpt.isPresent()) {
            Connection existing = existingOpt.get();
            if (existing.getStatus() == ConnectionStatus.ACCEPTED) {
                throw new ConflictException("You are already connected with this developer");
            }
            if (existing.getStatus() == ConnectionStatus.PENDING) {
                if (existing.getRequester().getId().equals(requester.getId())) {
                    throw new ConflictException("Connection request already sent");
                }
                throw new ConflictException("This developer has already sent you a connection request");
            }
            // Re-open a previously rejected request
            existing.setRequester(requester);
            existing.setReceiver(receiver);
            existing.setStatus(ConnectionStatus.PENDING);
            existing.setUpdatedAt(LocalDateTime.now());
            Connection saved = connectionRepository.save(existing);

            notificationService.createNotification(
                    requester,
                    receiver,
                    null,
                    NotificationType.CONNECTION_REQUEST,
                    requester.getFullName() + " sent you a connection request");

            return mapToResponse(saved, requester);
        }

        Connection connection = Connection.builder()
                .requester(requester)
                .receiver(receiver)
                .status(ConnectionStatus.PENDING)
                .createdAt(LocalDateTime.now())
                .updatedAt(LocalDateTime.now())
                .build();

        Connection saved = connectionRepository.save(connection);

        notificationService.createNotification(
                requester,
                receiver,
                null,
                NotificationType.CONNECTION_REQUEST,
                requester.getFullName() + " sent you a connection request");

        return mapToResponse(saved, requester);
    }

    @Override
    @Transactional
    public ConnectionResponseDTO acceptRequest(Long connectionId) {
        User currentUser = getCurrentUser();
        Connection connection = connectionRepository.findById(connectionId)
                .orElseThrow(() -> new ResourceNotFoundException("Connection request not found"));

        if (!connection.getReceiver().getId().equals(currentUser.getId())) {
            throw new ForbiddenException("Only the recipient can accept a connection request");
        }

        if (connection.getStatus() != ConnectionStatus.PENDING) {
            throw new BadRequestException("This connection request is no longer pending");
        }

        connection.setStatus(ConnectionStatus.ACCEPTED);
        connection.setUpdatedAt(LocalDateTime.now());
        Connection saved = connectionRepository.save(connection);

        notificationService.createNotification(
                currentUser,
                connection.getRequester(),
                null,
                NotificationType.CONNECTION_ACCEPTED,
                currentUser.getFullName() + " accepted your connection request");

        return mapToResponse(saved, currentUser);
    }

    @Override
    @Transactional
    public ConnectionResponseDTO rejectRequest(Long connectionId) {
        User currentUser = getCurrentUser();
        Connection connection = connectionRepository.findById(connectionId)
                .orElseThrow(() -> new ResourceNotFoundException("Connection request not found"));

        if (!connection.getReceiver().getId().equals(currentUser.getId())) {
            throw new ForbiddenException("Only the recipient can reject a connection request");
        }

        if (connection.getStatus() != ConnectionStatus.PENDING) {
            throw new BadRequestException("This connection request is no longer pending");
        }

        connection.setStatus(ConnectionStatus.REJECTED);
        connection.setUpdatedAt(LocalDateTime.now());
        Connection saved = connectionRepository.save(connection);

        return mapToResponse(saved, currentUser);
    }

    @Override
    @Transactional
    public void removeConnection(Long connectionId) {
        User currentUser = getCurrentUser();
        Connection connection = connectionRepository.findById(connectionId)
                .orElseThrow(() -> new ResourceNotFoundException("Connection not found"));

        boolean isParticipant = connection.getRequester().getId().equals(currentUser.getId())
                || connection.getReceiver().getId().equals(currentUser.getId());

        if (!isParticipant) {
            throw new ForbiddenException("You do not have permission to remove this connection");
        }

        connectionRepository.delete(connection);
    }

    @Override
    @Transactional
    public void removeConnectionByUserId(Long userId) {
        User currentUser = getCurrentUser();
        User targetUser = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Developer not found"));

        Connection connection = connectionRepository.findBetween(currentUser, targetUser)
                .orElseThrow(() -> new ResourceNotFoundException("No connection found with this developer"));

        connectionRepository.delete(connection);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ConnectionResponseDTO> getMyConnections() {
        User currentUser = getCurrentUser();
        return connectionRepository.findByUserAndStatus(currentUser, ConnectionStatus.ACCEPTED)
                .stream()
                .map(c -> mapToResponse(c, currentUser))
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<ConnectionResponseDTO> getIncomingRequests() {
        User currentUser = getCurrentUser();
        return connectionRepository.findByReceiverAndStatusOrderByCreatedAtDesc(currentUser, ConnectionStatus.PENDING)
                .stream()
                .map(c -> mapToResponse(c, currentUser))
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public List<ConnectionResponseDTO> getSentRequests() {
        User currentUser = getCurrentUser();
        return connectionRepository.findByRequesterAndStatusOrderByCreatedAtDesc(currentUser, ConnectionStatus.PENDING)
                .stream()
                .map(c -> mapToResponse(c, currentUser))
                .toList();
    }

    @Override
    @Transactional(readOnly = true)
    public ConnectionStatusDTO getConnectionStatus(Long userId) {
        User currentUser = getCurrentUser();
        if (currentUser.getId().equals(userId)) {
            return ConnectionStatusDTO.builder().status("NONE").build();
        }
        User targetUser = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Developer not found"));

        Optional<Connection> existingOpt = connectionRepository.findBetween(currentUser, targetUser);
        if (existingOpt.isEmpty()) {
            return ConnectionStatusDTO.builder().status("NONE").build();
        }
        Connection conn = existingOpt.get();
        if (conn.getStatus() == ConnectionStatus.ACCEPTED) {
            return ConnectionStatusDTO.builder().status("CONNECTED").connectionId(conn.getId()).build();
        }
        if (conn.getStatus() == ConnectionStatus.PENDING) {
            String status = conn.getRequester().getId().equals(currentUser.getId())
                    ? "PENDING_SENT"
                    : "PENDING_RECEIVED";
            return ConnectionStatusDTO.builder().status(status).connectionId(conn.getId()).build();
        }
        return ConnectionStatusDTO.builder().status("NONE").build();
    }

    private ConnectionResponseDTO mapToResponse(Connection connection, User currentUser) {
        boolean isSender = connection.getRequester().getId().equals(currentUser.getId());
        User other = isSender ? connection.getReceiver() : connection.getRequester();

        return ConnectionResponseDTO.builder()
                .id(connection.getId())
                .status(connection.getStatus().name())
                .direction(isSender ? "SENT" : "RECEIVED")
                .createdAt(connection.getCreatedAt())
                .updatedAt(connection.getUpdatedAt())
                .user(userService.mapToBasicResponse(other))
                .build();
    }
}
