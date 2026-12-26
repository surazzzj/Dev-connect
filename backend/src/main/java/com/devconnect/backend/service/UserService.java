package com.devconnect.backend.service;

import com.devconnect.backend.dto.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface UserService {

    UserResponseDTO registerUser(UserRequestDTO request);

    List<UserResponseDTO> getAllUsers();

    UserResponseDTO getUserById(Long id);

    void deleteUser(Long id);

    UserResponseDTO getCurrentUser();

    UserResponseDTO updateCurrentUser(UserProfileUpdateDTO request);

    UserResponseDTO updateAvatar(MultipartFile file);

    List<UserResponseDTO> searchUsers(String keyword);

    List<UserResponseDTO> getSuggestedUsers(int limit);

    UserProfileDTO getUserProfile(Long id);

    UserProfileDTO getUserProfileByUsername(String username);

    UserProfileDTO getMyProfile();

    DashboardDTO getDashboard();

    DeveloperJourneyDTO getDeveloperJourney();

    UserResponseDTO mapToBasicResponse(com.devconnect.backend.entity.User user);

}
