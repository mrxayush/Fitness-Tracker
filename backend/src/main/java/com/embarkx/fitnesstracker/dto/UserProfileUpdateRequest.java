package com.embarkx.fitnesstracker.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserProfileUpdateRequest {

    private String name;
    private Integer age;
    private Double height;
    private Double weight;
    private String gender;
}
