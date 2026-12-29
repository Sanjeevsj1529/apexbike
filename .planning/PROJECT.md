# VeloDrift — Bike Rental System

## Vision
**VeloDrift** is a full-stack urban & adventure bike rental platform featuring an ultra-interactive, animated marketing landing page that seamlessly transitions riders into a complete bike rental management system powered by a **Java (Spring Boot)** backend and **MySQL** relational database.

## Core Architecture
- **Database:** MySQL 8.x (`velodrift_db`) with normalized tables for `stations`, `bikes`, `users`, `rentals`, and `reviews`.
- **Backend:** Java 17 + Spring Boot 3.x REST API (`com.velodrift`), Spring Data JPA / Hibernate, transactional booking & return workflows, fleet analytics endpoints, and CORS support.
- **Frontend:** React 19 + TypeScript + Vite + Tailwind CSS + shadcn-style accessible UI primitives + GSAP scroll/transition choreography + Lucide icons.

## User Journey
1. **Interactive Landing Page (`/`)**: Kinetic hero with live telemetry showcase, interactive bike category explorer, real-time trip & fare estimator, clickable SVG station network map, and smooth transition CTA into the live system.
2. **Rental System (`/app`)**: Live fleet catalog with multi-criteria filtering, instant transactional booking with hourly/daily pricing & add-ons, active rides tracker with one-click return/cancel, station hub browser, and fleet admin analytics dashboard.
