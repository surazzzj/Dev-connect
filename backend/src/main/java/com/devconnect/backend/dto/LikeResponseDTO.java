package com.devconnect.backend.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LikeResponseDTO {
    private boolean liked;
    private long likesCount;
    private String message;
}
