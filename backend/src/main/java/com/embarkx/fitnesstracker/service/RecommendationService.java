package com.embarkx.fitnesstracker.service;

import com.embarkx.fitnesstracker.dto.RecommendationResponse;
import com.embarkx.fitnesstracker.model.ActivityType;

import java.util.List;

public interface RecommendationService {

    List<RecommendationResponse> getUserRecommendations(String userEmail, ActivityType activityType, String category);

    List<RecommendationResponse> generateRecommendations(String userEmail);
}
