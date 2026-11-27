package com.embarkx.fitnesstracker.config;

import com.embarkx.fitnesstracker.model.*;
import com.embarkx.fitnesstracker.repository.ActivityRepository;
import com.embarkx.fitnesstracker.repository.RecommendationRepository;
import com.embarkx.fitnesstracker.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final ActivityRepository activityRepository;
    private final RecommendationRepository recommendationRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (userRepository.count() == 0) {
            log.info("Seeding initial fitness tracker demo data...");

            // Create Demo User
            User john = User.builder()
                    .name("John Doe")
                    .email("john@example.com")
                    .password(passwordEncoder.encode("password123"))
                    .age(28)
                    .height(178.0)
                    .weight(74.5)
                    .gender("MALE")
                    .role(Role.ROLE_USER)
                    .build();

            // Create Admin User
            User admin = User.builder()
                    .name("Admin User")
                    .email("admin@example.com")
                    .password(passwordEncoder.encode("admin123"))
                    .age(32)
                    .height(182.0)
                    .weight(79.0)
                    .gender("MALE")
                    .role(Role.ROLE_ADMIN)
                    .build();

            userRepository.saveAll(List.of(john, admin));

            // Seed sample activities for John
            LocalDate today = LocalDate.now();
            List<Activity> sampleActivities = List.of(
                    Activity.builder()
                            .user(john)
                            .activityType(ActivityType.RUNNING)
                            .duration(45)
                            .caloriesBurned(460.0)
                            .distance(6.2)
                            .date(today.minusDays(0))
                            .notes("Morning outdoor run around Central Park. Great pace!")
                            .build(),
                    Activity.builder()
                            .user(john)
                            .activityType(ActivityType.WEIGHTLIFTING)
                            .duration(60)
                            .caloriesBurned(380.0)
                            .distance(0.0)
                            .date(today.minusDays(1))
                            .notes("Upper body strength workout: Bench press, pull-ups, dumbbell curls.")
                            .build(),
                    Activity.builder()
                            .user(john)
                            .activityType(ActivityType.CYCLING)
                            .duration(50)
                            .caloriesBurned(420.0)
                            .distance(15.4)
                            .date(today.minusDays(2))
                            .notes("Evening road cycling with moderate headwind.")
                            .build(),
                    Activity.builder()
                            .user(john)
                            .activityType(ActivityType.SWIMMING)
                            .duration(40)
                            .caloriesBurned(350.0)
                            .distance(1.2)
                            .date(today.minusDays(3))
                            .notes("Freestyle laps at local Olympic swimming pool.")
                            .build(),
                    Activity.builder()
                            .user(john)
                            .activityType(ActivityType.YOGA)
                            .duration(35)
                            .caloriesBurned(150.0)
                            .distance(0.0)
                            .date(today.minusDays(4))
                            .notes("Vinyasa flow session for flexibility and core recovery.")
                            .build()
            );

            activityRepository.saveAll(sampleActivities);

            // Seed sample recommendations for John
            List<Recommendation> sampleRecommendations = List.of(
                    Recommendation.builder()
                            .user(john)
                            .title("Optimal Hydration Target")
                            .message("With high cardio output today (460 kcal burned), aim to drink at least 3.2L of water and replenish electrolytes.")
                            .category("HYDRATION")
                            .activityType(ActivityType.RUNNING)
                            .build(),
                    Recommendation.builder()
                            .user(john)
                            .title("Post-Workout Protein Intake")
                            .message("Consume 25-30g of fast-absorbing protein within 45 minutes to optimize muscle protein synthesis after lifting.")
                            .category("NUTRITION")
                            .activityType(ActivityType.WEIGHTLIFTING)
                            .build(),
                    Recommendation.builder()
                            .user(john)
                            .title("Active Recovery Suggestion")
                            .message("You logged 3 consecutive intense days. Consider light yoga or a 20-min walking session to facilitate lactic acid clearance.")
                            .category("RECOVERY")
                            .activityType(ActivityType.YOGA)
                            .build(),
                    Recommendation.builder()
                            .user(john)
                            .title("Progression Recommendation")
                            .message("Great running pace! Try adding 4x200m interval sprints next session to boost VO2 max and aerobic threshold.")
                            .category("WORKOUT")
                            .activityType(ActivityType.RUNNING)
                            .build()
            );

            recommendationRepository.saveAll(sampleRecommendations);

            log.info("Demo data initialization completed successfully!");
        }
    }
}
