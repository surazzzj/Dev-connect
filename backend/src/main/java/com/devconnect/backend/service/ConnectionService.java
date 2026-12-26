package com.devconnect.backend.service;

import com.devconnect.backend.dto.ConnectionResponseDTO;
import com.devconnect.backend.dto.ConnectionStatusDTO;

import java.util.List;

public interface ConnectionService {

    ConnectionResponseDTO sendRequest(Long receiverId);

    ConnectionResponseDTO acceptRequest(Long connectionId);

    ConnectionResponseDTO rejectRequest(Long connectionId);

    void removeConnection(Long connectionId);

    void removeConnectionByUserId(Long userId);

    List<ConnectionResponseDTO> getMyConnections();

    List<ConnectionResponseDTO> getIncomingRequests();

    List<ConnectionResponseDTO> getSentRequests();

    ConnectionStatusDTO getConnectionStatus(Long userId);

}
