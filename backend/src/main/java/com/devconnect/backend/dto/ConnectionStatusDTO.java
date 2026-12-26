package com.devconnect.backend.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ConnectionStatusDTO {
    private String status; // NONE, PENDING_SENT, PENDING_RECEIVED, CONNECTED
    private Long connectionId;
}
