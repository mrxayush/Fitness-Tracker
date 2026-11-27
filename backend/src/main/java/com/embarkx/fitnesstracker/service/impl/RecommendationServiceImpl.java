package com.embarkx.fitnesstracker.service.impl;

import com.embarkx.fitnesstracker.dto.RecommendationResponse;
import com.embarkx.fitnesstracker.exception.ResourceNotFoundException;
import com.embarkx.fitnesstracker.model.*;
import com.embarkx.fitnesstracker.repository.ActivityRepository;
import com.embarkx.fitnesstracker.repository.RecommendationRepository;
import com.embarkx.fitnesstracker.repository.UserRepository;
import com.embarkx.fitnesstracker.service.RecommendationService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class RecommendationServiceImpl implements RecommendationService {

    private final RecommendationRepository recommendationRepository;
    private final ActivityRepository activityRepository;
    private final UserRepository userRepository;

    @Override
    @Transactional(readOnly = true)
    public List<RecommendationResponse> getUserRecommendations(String userEmail, ActivityType activityType, String category) {
        User user = findUserByEmail(userEmail);
        List<Recommendation> list;

        if (activityType != null) {
            list = recommendationRepository.findByUserIdAndActivityType(user.getId(), activityType);
        } else if (category != null && !category.isBlank()) {
            list = recommendationRepository.findByUserIdAndCategory(user.getId(), category.toUpperCase());
        } else {
            list = recommendationRepository.findByUserIdOrderByCreatedAtDesc(user.getId());
        }

        return list.stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public List<RecommendationResponse> generateRecommendations(String userEmail) {
        User user = findUserByEmail(userEmail);
        List<Activity> activities = activityRepository.findByUserIdOrderByDateDesc(user.getId());

        // Clear previous recommendations to refresh with fresh insights
        recommendationRepository.deleteByUserId(user.getId());

        List<Recommendation> newRecommendations = new ArrayList<>();

        if (activities.isEmpty()) {
            newRecommendations.add(Recommendation.builder()
                    .user(user)
                    .title("Begin Your Fitness Journey")
                    .message("Logging your first workout helps calculate personalized caloric and endurance benchmarks. Start with a brisk 20-min walk or light jog!")
                    .category("WORKOUT")
                    .activityType(ActivityType.WALKING)
                    .build());
            newRecommendations.add(Recommendation.builder()
                    .user(user)
                    .title("Hydration Baseline")
                    .message("Drink at least 2.5 liters of clean water daily to support metabolism, nutrient delivery, and cognitive focus.")
                    .category("HYDRATION")
                    .build());
        } else {
            double totalCalories = activities.stream().mapToDouble(Activity::getCaloriesBurned).sum();
            long totalWorkouts = activities.size();
            Activity latest = activities.get(0);

            // Hydration recommendation based on energy expenditure
            double suggestedWaterLiters = Math.min(4.5, Math.max(2.5, 2.5 + (totalCalories / 3000.0)));
            newRecommendations.add(Recommendation.builder()
                    .user(user)
                    .title("Dynamic Hydration Target")
                    .message(String.format("Based on your recent energy expenditure (%.0f kcal burned), aim for %.1fL of fluids daily with electrolyte replenishment.", totalCalories, suggestedWaterLiters))
                    .category("HYDRATION")
                    .activityType(latest.getActivityType())
                    .build());

            // Nutrition recommendation based on workout intensity
            if (latest.getActivityType() == ActivityType.WEIGHTLIFTING || latest.getActivityType() == ActivityType.HIIT) {
                newRecommendations.add(Recommendation.builder()
                        .user(user)
                        .title("Muscle Synthesis & Recovery Diet")
                        .message("Incorporate 1.6 - 2.0g of protein per kg of body weight. Add complex carbs within 2 hours post-session to replenish depleted glycogen stores.")
                        .category("NUTRITION")
                        .activityType(latest.getActivityType())
                        .build());
            } else {
                newRecommendations.add(Recommendation.builder()
                        .user(user)
                        .title("Aerobic Endurance Nutrition")
                        .message("For cardiovascular training like " + latest.getActivityType().name().toLowerCase() + ", fuel with slow-digesting oats or bananas 60 minutes before training.")
                        .category("NUTRITION")
                        .activityType(latest.getActivityType())
                        .build());
            }

            // Recovery recommendation
            if (totalWorkouts >= 4) {
                newRecommendations.add(Recommendation.builder()
                        .user(user)
                        .title("Active Rest Day Recommended")
                        .message("You've sustained consistent training frequency. Schedule a low-impact recovery day with foam rolling, stretching, or gentle yoga.")
                        .category("RECOVERY")
                        .activityType(ActivityType.YOGA)
                        .build());
            } else {
                newRecommendations.add(Recommendation.builder()
                        .user(user)
                        .title("Rest & Sleep Optimization")
                        .message("Aim for 7 to 9 hours of restorative sleep. 90% of physiological tissue repair and growth hormone secretion occurs during deep sleep stages.")
                        .category("RECOVERY")
                        .build());
            }

            // Progression / Workout target
            newRecommendations.add(Recommendation.builder()
                    .user(user)
                    .title("Progressive Overload Target")
                    .message(String.format("Build on your last %s session (%d mins). Target a 5%% increase in duration or intensity for your upcoming session.", latest.getActivityType().name().toLowerCase(), latest.getDuration()))
                    .category("WORKOUT")
                    .activityType(latest.getActivityType())
                    .build());
        }

        List<Recommendation> saved = recommendationRepository.saveAll(newRecommendations);
        return saved.stream().map(this::mapToResponse).collect(Collectors.toList());
    }

    private User findUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with email: " + email));
    }

    private RecommendationResponse mapToResponse(Recommendation recommendation) {
        return RecommendationResponse.builder()
                .id(recommendation.getId())
                .userId(recommendation.getUser().getId())
                .title(recommendation.getTitle())
                .message(recommendation.getMessage())
                .category(recommendation.getCategory())
                .activityType(recommendation.getActivityType())
                .createdAt(recommendation.getCreatedAt())
                .build();
    }
}
