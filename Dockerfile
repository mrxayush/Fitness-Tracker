# Build stage using official Maven + Temurin 21
FROM maven:3.9-eclipse-temurin-21-alpine AS build
WORKDIR /app

# Copy backend pom and source code
COPY backend/pom.xml .
COPY backend/src ./src

# Build package skipping tests
RUN mvn clean package -DskipTests

# Run stage
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
VOLUME /tmp
COPY --from=build /app/target/fitness-tracker-*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
