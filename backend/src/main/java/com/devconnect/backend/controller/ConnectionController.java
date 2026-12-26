package com.devconnect.backend.controller;

import com.devconnect.backend.dto.ConnectionResponseDTO;
import com.devconnect.backend.dto.ConnectionStatusDTO;
import com.devconnect.backend.service.ConnectionService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/connections")
public class ConnectionController {

    private final ConnectionService connectionService;

    public ConnectionController(ConnectionService connectionService) {
        this.connectionService = connectionService;
    }

    @PostMapping("/request/{receiverId}")
    public ResponseEntity<ConnectionResponseDTO> sendRequest(@PathVariable Long receiverId) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(connectionService.sendRequest(receiverId));
    }

    @PutMapping("/{connectionId}/accept")
    public ResponseEntity<ConnectionResponseDTO> acceptRequest(@PathVariable Long connectionId) {
        return ResponseEntity.ok(connectionService.acceptRequest(connectionId));
    }

    @PutMapping("/{connectionId}/reject")
    public ResponseEntity<ConnectionResponseDTO> rejectRequest(@PathVariable Long connectionId) {
        return ResponseEntity.ok(connectionService.rejectRequest(connectionId));
    }

    @DeleteMapping("/{connectionId}")
    public ResponseEntity<Map<String, Object>> removeConnection(@PathVariable Long connectionId) {
        connectionService.removeConnection(connectionId);
        return ResponseEntity.ok(Map.of("success", true, "message", "Connection removed successfully"));
    }

    @DeleteMapping("/user/{userId}")
    public ResponseEntity<Map<String, Object>> removeConnectionByUserId(@PathVariable Long userId) {
        connectionService.removeConnectionByUserId(userId);
        return ResponseEntity.ok(Map.of("success", true, "message", "Connection removed successfully"));
    }

    @GetMapping
    public List<ConnectionResponseDTO> getMyConnections() {
        return connectionService.getMyConnections();
    }

    @GetMapping("/requests/incoming")
    public List<ConnectionResponseDTO> getIncomingRequests() {
        return connectionService.getIncomingRequests();
    }

    @GetMapping("/requests/sent")
    public List<ConnectionResponseDTO> getSentRequests() {
        return connectionService.getSentRequests();
    }

    @GetMapping("/status/{userId}")
    public ConnectionStatusDTO getConnectionStatus(@PathVariable Long userId) {
        return connectionService.getConnectionStatus(userId);
    }
}
