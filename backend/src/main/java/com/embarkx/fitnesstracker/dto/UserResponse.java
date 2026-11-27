package com.embarkx.fitnesstracker.dto;

import com.embarkx.fitnesstracker.model.Role;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserResponse {

    private Long id;
    private String name;
    private String email;
    private Integer age;
    private Double height;
    private Double weight;
    private String gender;
    private Role role;
    private Double bmi;
    private String bmiCategory;
    private LocalDateTime createdAt;
}
