package com.devconnect.backend.dto;

import lombok.*;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PostRequestDTO {

    private String caption;

    private String imageUrl;

    private String code;

    private String language;

    private String link;

    private List<String> tags;

}
