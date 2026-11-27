package com.embarkx.fitnesstracker.dto;

import com.embarkx.fitnesstracker.model.ActivityType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RecommendationResponse {

    private Long id;
    private Long userId;
    private String title;
    private String message;
    private String category;
    private ActivityType activityType;
    private LocalDateTime createdAt;
}
