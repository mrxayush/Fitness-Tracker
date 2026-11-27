package com.embarkx.fitnesstracker.config;

import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.enums.SecuritySchemeType;
import io.swagger.v3.oas.annotations.info.Contact;
import io.swagger.v3.oas.annotations.info.Info;
import io.swagger.v3.oas.annotations.info.License;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.security.SecurityScheme;
import org.springframework.context.annotation.Configuration;

@Configuration
@OpenAPIDefinition(
        info = @Info(
                title = "Fitness Tracker REST API",
                version = "1.0.0",
                description = "Complete Backend REST API for Fitness Tracker Application with Spring Security, JWT & Docker (EmbarkX Course)",
                contact = @Contact(name = "EmbarkX Fitness Tracker", url = "https://embarkx.com"),
                license = @License(name = "MIT License")
        ),
        security = @SecurityRequirement(name = "bearerAuth")
)
@SecurityScheme(
        name = "bearerAuth",
        type = SecuritySchemeType.HTTP,
        scheme = "bearer",
        bearerFormat = "JWT",
        description = "Enter JWT Bearer token to authorize requests"
)
public class OpenApiConfig {
}
