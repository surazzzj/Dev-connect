package com.devconnect.backend.controller;

import com.devconnect.backend.dto.*;
import com.devconnect.backend.service.UserService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/register")
    public ResponseEntity<UserResponseDTO> registerUser(@Valid @RequestBody UserRequestDTO request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(userService.registerUser(request));
    }

    @GetMapping
    public List<UserResponseDTO> getAllUsers() {
        return userService.getAllUsers();
    }

    @GetMapping("/suggestions")
    public List<UserResponseDTO> getSuggestedUsers(@RequestParam(defaultValue = "8") int limit) {
        return userService.getSuggestedUsers(limit);
    }

    @GetMapping("/dashboard")
    public DashboardDTO getDashboard() {
        return userService.getDashboard();
    }

    @GetMapping("/journey")
    public DeveloperJourneyDTO getDeveloperJourney() {
        return userService.getDeveloperJourney();
    }

    @GetMapping("/me")
    public UserResponseDTO getCurrentUser() {
        return userService.getCurrentUser();
    }

    @PutMapping("/me")
    public UserResponseDTO updateCurrentUser(@Valid @RequestBody UserProfileUpdateDTO request) {
        return userService.updateCurrentUser(request);
    }

    @PostMapping(value = "/me/avatar", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public UserResponseDTO updateAvatar(@RequestParam("file") MultipartFile file) {
        return userService.updateAvatar(file);
    }

    @GetMapping("/search")
    public List<UserResponseDTO> searchUsers(@RequestParam(defaultValue = "") String keyword) {
        return userService.searchUsers(keyword);
    }

    @GetMapping("/profile/me")
    public UserProfileDTO getMyProfile() {
        return userService.getMyProfile();
    }

    @GetMapping("/profile/{id}")
    public UserProfileDTO getProfile(@PathVariable Long id) {
        return userService.getUserProfile(id);
    }

    @GetMapping("/profile/username/{username}")
    public UserProfileDTO getProfileByUsername(@PathVariable String username) {
        return userService.getUserProfileByUsername(username);
    }

    @GetMapping("/{id}")
    public UserResponseDTO getUserById(@PathVariable Long id) {
        return userService.getUserById(id);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, Object>> deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
        return ResponseEntity.ok(Map.of("success", true, "message", "User deleted successfully"));
    }

}
