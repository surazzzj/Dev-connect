package com.devconnect.backend.service;

import com.devconnect.backend.dto.LoginRequestDTO;
import com.devconnect.backend.dto.LoginResponseDTO;
import com.devconnect.backend.dto.RefreshTokenRequestDTO;
import com.devconnect.backend.dto.RefreshTokenResponseDTO;

public interface AuthService {

    LoginResponseDTO login(LoginRequestDTO request);

    RefreshTokenResponseDTO refreshToken(
            RefreshTokenRequestDTO request);
}