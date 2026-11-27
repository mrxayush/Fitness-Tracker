package com.embarkx.fitnesstracker.repository;

import com.embarkx.fitnesstracker.model.ActivityType;
import com.embarkx.fitnesstracker.model.Recommendation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RecommendationRepository extends JpaRepository<Recommendation, Long> {

    List<Recommendation> findByUserIdOrderByCreatedAtDesc(Long userId);

    List<Recommendation> findByUserIdAndActivityType(Long userId, ActivityType activityType);

    List<Recommendation> findByUserIdAndCategory(Long userId, String category);

    void deleteByUserId(Long userId);
}
