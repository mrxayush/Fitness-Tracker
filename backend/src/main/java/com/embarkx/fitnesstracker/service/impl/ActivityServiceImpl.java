package com.embarkx.fitnesstracker.service.impl;

import com.embarkx.fitnesstracker.dto.ActivityRequest;
import com.embarkx.fitnesstracker.dto.ActivityResponse;
import com.embarkx.fitnesstracker.dto.ActivityStatsResponse;
import com.embarkx.fitnesstracker.exception.ResourceNotFoundException;
import com.embarkx.fitnesstracker.model.Activity;
import com.embarkx.fitnesstracker.model.ActivityType;
import com.embarkx.fitnesstracker.model.User;
import com.embarkx.fitnesstracker.repository.ActivityRepository;
import com.embarkx.fitnesstracker.repository.UserRepository;
import com.embarkx.fitnesstracker.service.ActivityService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ActivityServiceImpl implements ActivityService {

    private final ActivityRepository activityRepository;
    private final UserRepository userRepository;

    @Override
    @Transactional
    public ActivityResponse createActivity(String userEmail, ActivityRequest request) {
        User user = findUserByEmail(userEmail);

        Activity activity = Activity.builder()
                .user(user)
                .activityType(request.getActivityType())
                .duration(request.getDuration())
                .caloriesBurned(request.getCaloriesBurned())
                .distance(request.getDistance() != null ? request.getDistance() : 0.0)
                .date(request.getDate() != null ? request.getDate() : LocalDate.now())
                .notes(request.getNotes())
                .build();

        Activity savedActivity = activityRepository.save(activity);
        return mapToResponse(savedActivity);
    }

    @Override
    @Transactional(readOnly = true)
    public List<ActivityResponse> getUserActivities(String userEmail, ActivityType activityType) {
        User user = findUserByEmail(userEmail);
        List<Activity> activities;

        if (activityType != null) {
            activities = activityRepository.findByUserIdAndActivityTypeOrderByDateDesc(user.getId(), activityType);
        } else {
            activities = activityRepository.findByUserIdOrderByDateDesc(user.getId());
        }

        return activities.stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional(readOnly = true)
    public ActivityResponse getActivityById(String userEmail, Long activityId) {
        User user = findUserByEmail(userEmail);
        Activity activity = activityRepository.findById(activityId)
                .filter(a -> a.getUser().getId().equals(user.getId()))
                .orElseThrow(() -> new ResourceNotFoundException("Activity not found with id: " + activityId));

        return mapToResponse(activity);
    }

    @Override
    @Transactional
    public ActivityResponse updateActivity(String userEmail, Long activityId, ActivityRequest request) {
        User user = findUserByEmail(userEmail);
        Activity activity = activityRepository.findById(activityId)
                .filter(a -> a.getUser().getId().equals(user.getId()))
                .orElseThrow(() -> new ResourceNotFoundException("Activity not found with id: " + activityId));

        activity.setActivityType(request.getActivityType());
        activity.setDuration(request.getDuration());
        activity.setCaloriesBurned(request.getCaloriesBurned());
        if (request.getDistance() != null) {
            activity.setDistance(request.getDistance());
        }
        if (request.getDate() != null) {
            activity.setDate(request.getDate());
        }
        activity.setNotes(request.getNotes());

        Activity updatedActivity = activityRepository.save(activity);
        return mapToResponse(updatedActivity);
    }

    @Override
    @Transactional
    public void deleteActivity(String userEmail, Long activityId) {
        User user = findUserByEmail(userEmail);
        Activity activity = activityRepository.findById(activityId)
                .filter(a -> a.getUser().getId().equals(user.getId()))
                .orElseThrow(() -> new ResourceNotFoundException("Activity not found with id: " + activityId));

        activityRepository.delete(activity);
    }

    @Override
    @Transactional(readOnly = true)
    public ActivityStatsResponse getActivityStats(String userEmail) {
        User user = findUserByEmail(userEmail);
        List<Activity> activities = activityRepository.findByUserIdOrderByDateDesc(user.getId());

        long totalWorkouts = activities.size();
        long totalDurationMinutes = activities.stream().mapToLong(Activity::getDuration).sum();
        double totalCaloriesBurned = Math.round(activities.stream().mapToDouble(Activity::getCaloriesBurned).sum() * 10.0) / 10.0;
        double totalDistanceKm = Math.round(activities.stream().mapToDouble(a -> a.getDistance() != null ? a.getDistance() : 0.0).sum() * 10.0) / 10.0;
        double averageCaloriesPerWorkout = totalWorkouts > 0 ? Math.round((totalCaloriesBurned / totalWorkouts) * 10.0) / 10.0 : 0.0;

        Map<String, Long> workoutsByType = new HashMap<>();
        for (Activity a : activities) {
            String typeName = a.getActivityType().name();
            workoutsByType.put(typeName, workoutsByType.getOrDefault(typeName, 0L) + 1L);
        }

        String mostFrequentActivity = workoutsByType.entrySet().stream()
                .max(Map.Entry.comparingByValue())
                .map(Map.Entry::getKey)
                .orElse("None");

        return ActivityStatsResponse.builder()
                .totalWorkouts(totalWorkouts)
                .totalDurationMinutes(totalDurationMinutes)
                .totalCaloriesBurned(totalCaloriesBurned)
                .totalDistanceKm(totalDistanceKm)
                .averageCaloriesPerWorkout(averageCaloriesPerWorkout)
                .mostFrequentActivity(mostFrequentActivity)
                .workoutsByType(workoutsByType)
                .build();
    }

    private User findUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with email: " + email));
    }

    private ActivityResponse mapToResponse(Activity activity) {
        return ActivityResponse.builder()
                .id(activity.getId())
                .userId(activity.getUser().getId())
                .activityType(activity.getActivityType())
                .duration(activity.getDuration())
                .caloriesBurned(activity.getCaloriesBurned())
                .distance(activity.getDistance())
                .date(activity.getDate())
                .notes(activity.getNotes())
                .createdAt(activity.getCreatedAt())
                .build();
    }
}
