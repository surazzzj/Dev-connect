package com.devconnect.backend.service;

import com.devconnect.backend.dto.LikeResponseDTO;

public interface LikeService {

    LikeResponseDTO toggleLike(Long postId);

    long getLikesCount(Long postId);

}
