@echo off
echo ========================================================
echo   Starting FitPulse Spring Boot 4 Backend API Service
echo ========================================================
cd backend
if defined JAVA_HOME (
    mvn spring-boot:run
) else (
    set "JAVA_HOME=C:\Program Files\Java\jdk-27"
    mvn spring-boot:run
)
pause
