# CoreFit - Modern High-Performance Fitness Tracker

A production-grade, end-to-end Fitness Tracker application combining:
- **Backend Architecture:** Full-stack Spring Boot 4 REST API with Spring Security & JWT authorization based on the course **"[DAY 40-74] Spring Boot 4 Project Course | Build Fitness Tracker with Spring Security, JWT & Docker"** by **EmbarkX (Faisal Memon)**.
- **Frontend UI/UX:** High-performance, luxury athletic design inspired by **[CoreFit – Modern Fitness Website Design by Phenomenon Studio (Dribbble)](https://dribbble.com/shots/26048569-CoreFit-Modern-Fitness-Website-Design)**.

---

## 🎨 UI/UX Redesign Highlights (Inspired by CoreFit on Dribbble)
- **Obsidian & Electric Volt Visual Identity:** High-contrast luxury fitness palette with deep carbon backdrops (`#07090e`), crisp hairline borders, and energetic **Electric Volt** (`#d4ff00`) accents.
- **Athletic Typography Hierarchy:** Modern display typography pairing (`Syne` + `Plus Jakarta Sans`) with uppercase athletic tags.
- **Bento Grid & KPI Dashboard:**
  - High-impact metrics: Total Volume, Active Caloric Burn, Time in Motion, Distance Covered.
  - **Weekly Target Milestone Meter:** Visual progress bar tracking weekly session consistency.
  - **Biometric Calibration Gauge:** Real-time Body Mass Index (BMI) meter with needle indicator and healthy mass range for athlete frame.
- **Training Disciplines & Classes:** Support for Running, Cycling, Swimming, Strength/Weightlifting, Yoga, Pilates, Cardio, and HIIT.
- **AI Performance & Recovery Protocols:** Dynamic coaching insights categorized by Hydration Strategy, Fuel & Nutrition, Recovery & Sleep, and Workout Progression.
- **Modern Workout Modal:** Discipline selector grid, quick duration presets (+15m, +30m, +45m, +60m), and live calorie burn calculation.

---

## 🌟 Key Features

### 🛡️ Backend (Spring Boot 3.4 & Spring Security)
- **Layered Architecture:** Controller-Service-Repository (CSR) with DTO & Builder patterns.
- **Authentication & Security:** Stateless JWT authentication (`OncePerRequestFilter`), BCrypt password hashing, and Role-Based Access Control (RBAC).
- **Domain Entities:** `User`, `Activity`, `Recommendation`, `Role` (`ROLE_USER`, `ROLE_ADMIN`), `ActivityType` (8 workout disciplines).
- **Automated Data Initialization:** Pre-seeded demo user and admin accounts with rich sample workouts and AI recommendations.
- **Biometric Analytics:** Real-time BMI calculation and health category indexing.
- **Database Support:** H2 in-memory/file database for zero-configuration development, plus MySQL production profile support.
- **OpenAPI & Swagger Documentation:** Interactive API testing at `/swagger-ui/index.html` with Bearer token authorization.
- **Containerization:** Multi-stage `Dockerfile` and `docker-compose.yml`.

### ⚡ Frontend (React 18 & Vite)
- **Full Responsiveness:** Optimized for smartphones, tablets, and wide desktop screens with mobile drawer navigation.
- **Auth Flow:** Sign Up (with biometric inputs: height, weight, age, gender) and Sign In with instant demo autofill buttons.
- **Interactive Dashboard:**
  - 4 Real-time Metric Cards: Total Workouts, Active Minutes, Calories Burned, Distance Covered.
  - Interactive BMI Gauge showing user's current score, category, and healthy target weight range.
  - Recent Activities stream with quick Edit and Delete.
  - Smart Health Insights banner with category badges (Hydration, Nutrition, Recovery, Progression).
- **Workout Logging:** Modal with activity types, duration presets, automatic calorie burn estimation, distance, and notes.
- **Workout Filter & Search:** Filter by discipline (Running, Cycling, Swimming, Lifting, Yoga, etc.) and search by notes.
- **AI Recommendation Engine:** Categorized insights with a "Generate Fresh Insights" trigger that dynamically analyzes activity logs.
- **Profile Management:** Editable height, weight, and biometrics with immediate BMI recalculation.

---

## 🏗️ Architecture & Tech Stack

```mermaid
flowchart LR
    A[React 18 + Vite SPA] -->|JSON / JWT Bearer| B[Spring Cloud / Tomcat Port 8080]
    B --> C[JwtAuthenticationFilter]
    C --> D[RestController Layer]
    D --> E[Service Layer]
    E --> F[Spring Data JPA Repositories]
    F --> G[(H2 In-Memory / MySQL DB)]
```

| Layer | Technologies |
|---|---|
| **Backend Framework** | Spring Boot 3.4.1, Spring Data JPA, Spring Security 6 |
| **Security & Auth** | JSON Web Token (JJWT 0.12.6), BCrypt, RBAC |
| **Database** | H2 (Default dev), MySQL 8.0 (Docker/Production) |
| **Documentation** | Springdoc OpenAPI 2.6.0 (Swagger UI) |
| **Frontend Framework** | React 18, Vite 5, Modern CSS (Glassmorphism, Responsive Grid) |
| **Containerization** | Docker, Docker Compose, NGINX |

---

## 🚀 Quick Start Guide

### Prerequisites
- **Java**: JDK 21+ (or JDK 17)
- **Maven**: 3.8+
- **Node.js**: v18+ (tested on Node 26)
- **Docker** *(Optional)*: For containerized deployment

---

### Option 1: Run Locally (Recommended for Development)

#### 1. Start the Backend API:
```bash
cd backend
mvn spring-boot:run
```
*(Or double-click `run-backend.bat` on Windows)*

The backend will start at: **`http://localhost:8080`**
- **Swagger UI**: [http://localhost:8080/swagger-ui/index.html](http://localhost:8080/swagger-ui/index.html)
- **H2 Database Console**: [http://localhost:8080/h2-console](http://localhost:8080/h2-console)
  - JDBC URL: `jdbc:h2:mem:fitnesstracker`
  - Username: `sa`
  - Password: `password`

#### 2. Start the React Frontend:
```bash
cd frontend
npm install
npm run dev
```
*(Or double-click `run-frontend.bat` on Windows)*

The frontend will start at: **`http://localhost:5173`**

---

### Option 2: Run with Docker Compose

To start MySQL, Backend, and Frontend containers simultaneously:
```bash
docker-compose up --build
```
- **Frontend App**: `http://localhost:3000`
- **Backend API**: `http://localhost:8080`
- **MySQL Database**: `localhost:3306`

---

## 🔑 Pre-Configured Test Credentials

The backend automatically seeds these sample accounts upon first run:

| Role | Email | Password |
|---|---|---|
| **User (Demo)** | `john@example.com` | `password123` |
| **Administrator** | `admin@example.com` | `admin123` |

*(The React login page also features one-click "Quick Demo Autofill" buttons for instant access).*

---

## 📡 REST API Reference

### 🔐 Authentication (`/api/auth`)
| Method | Endpoint | Description | Public |
|---|---|---|---|
| `POST` | `/api/auth/register` | Register new user profile & return JWT | Yes |
| `POST` | `/api/auth/login` | Authenticate with credentials & return JWT | Yes |

### 👤 User Management (`/api/users`)
| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `GET` | `/api/users/me` | Fetch authenticated user profile & BMI | Yes (Bearer) |
| `PUT` | `/api/users/me` | Update height, weight, age, or name | Yes (Bearer) |

### 🏃 Activity Tracking (`/api/activities`)
| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `POST` | `/api/activities` | Log a new workout/activity | Yes (Bearer) |
| `GET` | `/api/activities` | List user workouts (optional `?type=RUNNING`) | Yes (Bearer) |
| `GET` | `/api/activities/{id}` | Get specific activity details | Yes (Bearer) |
| `PUT` | `/api/activities/{id}` | Update existing workout | Yes (Bearer) |
| `DELETE` | `/api/activities/{id}` | Remove workout by ID | Yes (Bearer) |
| `GET` | `/api/activities/stats` | Overall analytics & aggregates | Yes (Bearer) |

### 💡 Recommendations & AI (`/api/recommendations`)
| Method | Endpoint | Description | Auth Required |
|---|---|---|---|
| `GET` | `/api/recommendations` | Get personalized health recommendations | Yes (Bearer) |
| `POST` | `/api/recommendations/generate` | Trigger dynamic analysis of workout log | Yes (Bearer) |

---

## 📁 Repository Directory Structure

```text
Fitness-Tracker/
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/embarkx/fitnesstracker/
│   │   │   │   ├── config/             # SecurityConfig, WebConfig, OpenApiConfig, DataInitializer
│   │   │   │   ├── controller/         # AuthController, UserController, ActivityController, RecommendationController
│   │   │   │   ├── dto/                # Request & Response DTOs
│   │   │   │   ├── exception/          # GlobalExceptionHandler, Custom Exceptions
│   │   │   │   ├── model/              # User, Activity, Recommendation, Role, ActivityType
│   │   │   │   ├── repository/         # Spring Data JPA Repositories
│   │   │   │   ├── security/           # JwtService, JwtAuthenticationFilter, CustomUserDetailsService
│   │   │   │   └── service/            # Business Logic interfaces & implementations
│   │   │   └── resources/
│   │   │       ├── application.properties
│   │   │       └── application-mysql.properties
│   ├── pom.xml
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── api/                        # apiService.js (REST Client with Bearer token injection)
│   │   ├── components/                 # Navbar, Footer, ActivityCard, ActivityModal, BmiGauge, Icons
│   │   ├── context/                    # AuthContext.jsx
│   │   ├── pages/                      # Dashboard, ActivitiesPage, RecommendationsPage, ProfilePage, Login, Register
│   │   ├── App.jsx
│   │   └── index.css                   # Custom responsive glassmorphic stylesheet
│   ├── package.json
│   ├── vite.config.js
│   ├── Dockerfile
│   └── nginx.conf
├── docker-compose.yml
├── run-backend.bat
├── run-frontend.bat
└── README.md
```

---

## 📜 Credits & Acknowledgments
- Based on the YouTube course: [Day 40-74: Build Fitness Tracker with Spring Security, JWT & Docker](https://youtu.be/NViOWCfROQk) by **Faisal Memon (EmbarkX)**.
