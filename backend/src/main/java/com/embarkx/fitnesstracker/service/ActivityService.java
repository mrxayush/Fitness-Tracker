package com.embarkx.fitnesstracker.service;

import com.embarkx.fitnesstracker.dto.ActivityRequest;
import com.embarkx.fitnesstracker.dto.ActivityResponse;
import com.embarkx.fitnesstracker.dto.ActivityStatsResponse;
import com.embarkx.fitnesstracker.model.ActivityType;

import java.util.List;

public interface ActivityService {

    ActivityResponse createActivity(String userEmail, ActivityRequest request);

    List<ActivityResponse> getUserActivities(String userEmail, ActivityType activityType);

    ActivityResponse getActivityById(String userEmail, Long activityId);

    ActivityResponse updateActivity(String userEmail, Long activityId, ActivityRequest request);

    void deleteActivity(String userEmail, Long activityId);

    ActivityStatsResponse getActivityStats(String userEmail);
}
