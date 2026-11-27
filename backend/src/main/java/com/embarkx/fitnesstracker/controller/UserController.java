package com.embarkx.fitnesstracker.controller;

import com.embarkx.fitnesstracker.dto.ApiResponse;
import com.embarkx.fitnesstracker.dto.UserProfileUpdateRequest;
import com.embarkx.fitnesstracker.dto.UserResponse;
import com.embarkx.fitnesstracker.service.UserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
@Tag(name = "User Management", description = "Endpoints for user profile and health stats")
public class UserController {

    private final UserService userService;

    @GetMapping("/me")
    @Operation(summary = "Get current user profile", description = "Retrieves authenticated user details with BMI metrics")
    public ResponseEntity<ApiResponse<UserResponse>> getCurrentUser(Authentication authentication) {
        String email = authentication.getName();
        UserResponse response = userService.getCurrentUserProfile(email);
        return ResponseEntity.ok(ApiResponse.ok("User profile retrieved successfully", response));
    }

    @PutMapping("/me")
    @Operation(summary = "Update current user profile", description = "Updates biometric metrics like height, weight, age")
    public ResponseEntity<ApiResponse<UserResponse>> updateProfile(
            Authentication authentication,
            @RequestBody UserProfileUpdateRequest request
    ) {
        String email = authentication.getName();
        UserResponse response = userService.updateUserProfile(email, request);
        return ResponseEntity.ok(ApiResponse.ok("User profile updated successfully", response));
    }
}
