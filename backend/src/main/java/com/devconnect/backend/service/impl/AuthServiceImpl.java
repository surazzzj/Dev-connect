package com.devconnect.backend.service.impl;

import com.devconnect.backend.dto.LoginRequestDTO;
import com.devconnect.backend.dto.LoginResponseDTO;
import com.devconnect.backend.dto.RefreshTokenRequestDTO;
import com.devconnect.backend.dto.RefreshTokenResponseDTO;
import com.devconnect.backend.entity.User;
import com.devconnect.backend.exception.UnauthorizedException;
import com.devconnect.backend.repository.UserRepository;
import com.devconnect.backend.security.JwtService;
import com.devconnect.backend.service.AuthService;
import com.devconnect.backend.service.UserService;
import io.jsonwebtoken.JwtException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final BCryptPasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final UserService userService;

    public AuthServiceImpl(
            UserRepository userRepository,
            BCryptPasswordEncoder passwordEncoder,
            JwtService jwtService,
            UserService userService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.userService = userService;
    }

    @Override
    @Transactional(readOnly = true)
    public LoginResponseDTO login(LoginRequestDTO request) {
        String email = request.getEmail().trim().toLowerCase();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UnauthorizedException("Invalid email or password"));

        boolean matches = passwordEncoder.matches(request.getPassword(), user.getPassword());

        if (!matches) {
            throw new UnauthorizedException("Invalid email or password");
        }

        String accessToken = jwtService.generateToken(user.getEmail());
        String refreshToken = jwtService.generateRefreshToken(user.getEmail());

        return LoginResponseDTO.builder()
                .accessToken(accessToken)
                .refreshToken(refreshToken)
                .message("Login successful")
                .user(userService.mapToBasicResponse(user))
                .build();
    }

    @Override
    public RefreshTokenResponseDTO refreshToken(RefreshTokenRequestDTO request) {
        String refreshToken = request.getRefreshToken();
        if (refreshToken == null || refreshToken.isBlank()) {
            throw new UnauthorizedException("Refresh token is required");
        }

        try {
            String email = jwtService.extractEmail(refreshToken);

            if (!jwtService.isTokenValid(refreshToken, email)) {
                throw new UnauthorizedException("Invalid or expired refresh token");
            }

            if (userRepository.findByEmail(email).isEmpty()) {
                throw new UnauthorizedException("User no longer exists");
            }

            String newAccessToken = jwtService.generateToken(email);

            return RefreshTokenResponseDTO.builder()
                    .accessToken(newAccessToken)
                    .message("Access token refreshed successfully")
                    .build();
        } catch (JwtException | IllegalArgumentException ex) {
            throw new UnauthorizedException("Invalid or expired refresh token");
        }
    }
}
