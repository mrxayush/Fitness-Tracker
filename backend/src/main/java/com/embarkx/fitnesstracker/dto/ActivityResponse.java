package com.embarkx.fitnesstracker.dto;

import com.embarkx.fitnesstracker.model.ActivityType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ActivityResponse {

    private Long id;
    private Long userId;
    private ActivityType activityType;
    private Integer duration;
    private Double caloriesBurned;
    private Double distance;
    private LocalDate date;
    private String notes;
    private LocalDateTime createdAt;
}
