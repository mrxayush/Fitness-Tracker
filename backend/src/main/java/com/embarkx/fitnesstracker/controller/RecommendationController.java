package com.embarkx.fitnesstracker.controller;

import com.embarkx.fitnesstracker.dto.ApiResponse;
import com.embarkx.fitnesstracker.dto.RecommendationResponse;
import com.embarkx.fitnesstracker.model.ActivityType;
import com.embarkx.fitnesstracker.service.RecommendationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/recommendations")
@RequiredArgsConstructor
@Tag(name = "Recommendations", description = "Endpoints for smart health, workout, and nutrition recommendations")
public class RecommendationController {

    private final RecommendationService recommendationService;

    @GetMapping
    @Operation(summary = "Get user recommendations", description = "Retrieves personalized workout, nutrition, hydration, and recovery recommendations")
    public ResponseEntity<ApiResponse<List<RecommendationResponse>>> getRecommendations(
            Authentication authentication,
            @RequestParam(required = false) ActivityType type,
            @RequestParam(required = false) String category
    ) {
        String email = authentication.getName();
        List<RecommendationResponse> response = recommendationService.getUserRecommendations(email, type, category);
        return ResponseEntity.ok(ApiResponse.ok("Recommendations retrieved successfully", response));
    }

    @PostMapping("/generate")
    @Operation(summary = "Generate fresh recommendations", description = "Analyzes recent activity patterns and generates new personalized recommendations")
    public ResponseEntity<ApiResponse<List<RecommendationResponse>>> generateRecommendations(
            Authentication authentication
    ) {
        String email = authentication.getName();
        List<RecommendationResponse> response = recommendationService.generateRecommendations(email);
        return ResponseEntity.ok(ApiResponse.ok("Fresh recommendations generated successfully", response));
    }
}
