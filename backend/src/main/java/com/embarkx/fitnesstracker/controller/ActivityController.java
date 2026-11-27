package com.embarkx.fitnesstracker.controller;

import com.embarkx.fitnesstracker.dto.ActivityRequest;
import com.embarkx.fitnesstracker.dto.ActivityResponse;
import com.embarkx.fitnesstracker.dto.ActivityStatsResponse;
import com.embarkx.fitnesstracker.dto.ApiResponse;
import com.embarkx.fitnesstracker.model.ActivityType;
import com.embarkx.fitnesstracker.service.ActivityService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/activities")
@RequiredArgsConstructor
@Tag(name = "Activities", description = "Endpoints for logging, updating, and analyzing workouts and activities")
public class ActivityController {

    private final ActivityService activityService;

    @PostMapping
    @Operation(summary = "Log new activity", description = "Adds a workout/activity log for the authenticated user")
    public ResponseEntity<ApiResponse<ActivityResponse>> createActivity(
            Authentication authentication,
            @Valid @RequestBody ActivityRequest request
    ) {
        String email = authentication.getName();
        ActivityResponse response = activityService.createActivity(email, request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.ok("Activity logged successfully", response));
    }

    @GetMapping
    @Operation(summary = "Get user activities", description = "Retrieves all activities for the current user, optionally filtered by activity type")
    public ResponseEntity<ApiResponse<List<ActivityResponse>>> getUserActivities(
            Authentication authentication,
            @RequestParam(required = false) ActivityType type
    ) {
        String email = authentication.getName();
        List<ActivityResponse> response = activityService.getUserActivities(email, type);
        return ResponseEntity.ok(ApiResponse.ok("Activities retrieved successfully", response));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get activity by ID", description = "Retrieves details of a specific activity")
    public ResponseEntity<ApiResponse<ActivityResponse>> getActivityById(
            Authentication authentication,
            @PathVariable Long id
    ) {
        String email = authentication.getName();
        ActivityResponse response = activityService.getActivityById(email, id);
        return ResponseEntity.ok(ApiResponse.ok("Activity retrieved successfully", response));
    }

    @PutMapping("/{id}")
    @Operation(summary = "Update activity", description = "Updates details of an existing activity")
    public ResponseEntity<ApiResponse<ActivityResponse>> updateActivity(
            Authentication authentication,
            @PathVariable Long id,
            @Valid @RequestBody ActivityRequest request
    ) {
        String email = authentication.getName();
        ActivityResponse response = activityService.updateActivity(email, id, request);
        return ResponseEntity.ok(ApiResponse.ok("Activity updated successfully", response));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete activity", description = "Removes an activity log by ID")
    public ResponseEntity<ApiResponse<Void>> deleteActivity(
            Authentication authentication,
            @PathVariable Long id
    ) {
        String email = authentication.getName();
        activityService.deleteActivity(email, id);
        return ResponseEntity.ok(ApiResponse.ok("Activity deleted successfully", null));
    }

    @GetMapping("/stats")
    @Operation(summary = "Get activity statistics", description = "Calculates total workouts, calories burned, active duration, and averages")
    public ResponseEntity<ApiResponse<ActivityStatsResponse>> getActivityStats(Authentication authentication) {
        String email = authentication.getName();
        ActivityStatsResponse response = activityService.getActivityStats(email);
        return ResponseEntity.ok(ApiResponse.ok("Activity statistics retrieved successfully", response));
    }
}
