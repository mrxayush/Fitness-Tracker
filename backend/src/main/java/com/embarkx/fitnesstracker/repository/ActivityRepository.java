package com.embarkx.fitnesstracker.repository;

import com.embarkx.fitnesstracker.model.Activity;
import com.embarkx.fitnesstracker.model.ActivityType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface ActivityRepository extends JpaRepository<Activity, Long> {

    List<Activity> findByUserIdOrderByDateDesc(Long userId);

    List<Activity> findByUserIdAndActivityTypeOrderByDateDesc(Long userId, ActivityType activityType);

    List<Activity> findByUserIdAndDateBetweenOrderByDateDesc(Long userId, LocalDate startDate, LocalDate endDate);

    long countByUserId(Long userId);

    @Query("SELECT COALESCE(SUM(a.caloriesBurned), 0.0) FROM Activity a WHERE a.user.id = :userId")
    Double sumCaloriesByUserId(@Param("userId") Long userId);

    @Query("SELECT COALESCE(SUM(a.duration), 0) FROM Activity a WHERE a.user.id = :userId")
    Long sumDurationByUserId(@Param("userId") Long userId);

    @Query("SELECT COALESCE(SUM(a.distance), 0.0) FROM Activity a WHERE a.user.id = :userId")
    Double sumDistanceByUserId(@Param("userId") Long userId);
}
