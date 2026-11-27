package com.embarkx.fitnesstracker.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ActivityStatsResponse {

    private long totalWorkouts;
    private long totalDurationMinutes;
    private double totalCaloriesBurned;
    private double totalDistanceKm;
    private double averageCaloriesPerWorkout;
    private String mostFrequentActivity;
    private Map<String, Long> workoutsByType;
}
