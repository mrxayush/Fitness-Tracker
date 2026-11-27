package com.embarkx.fitnesstracker.service;

import com.embarkx.fitnesstracker.dto.*;

public interface UserService {

    AuthResponse register(RegisterRequest request);

    AuthResponse login(AuthRequest request);

    UserResponse getCurrentUserProfile(String email);

    UserResponse updateUserProfile(String email, UserProfileUpdateRequest request);
}
