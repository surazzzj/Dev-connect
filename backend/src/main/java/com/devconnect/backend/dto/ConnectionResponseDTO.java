package com.devconnect.backend.dto;

import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ConnectionResponseDTO {
    private Long id;
    private String status;
    private String direction; // "SENT" or "RECEIVED"
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private UserResponseDTO user; // The other developer
}
