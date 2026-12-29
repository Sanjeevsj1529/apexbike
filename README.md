# VeloDrift — Full-Stack Bike Rental System

A complete urban & electric bike rental platform built with **Java 17 (Spring Boot 3)**, **MySQL 8**, and **React + TypeScript + Tailwind CSS + GSAP**.

## Project Structure
- `backend/` — Java Spring Boot REST API (`com.velodrift`) + MySQL schema (`schema.sql`) & seed data (`data.sql`)
- `frontend/` — Interactive GSAP-animated Landing Page (`/`) + full Bike Rental System (`#/app`)
- `.planning/` — GSD project docs (`PROJECT.md`, `REQUIREMENTS.md`, `ROADMAP.md`, `UI-SPEC.md`)
- `design-system/velodrift/MASTER.md` — `ui-ux-pro-max` design tokens & typography

## 1. MySQL Database Setup
Ensure MySQL 8 is running on `localhost:3306` (default credentials `root`/`root`, or set `MYSQL_USER` / `MYSQL_PASSWORD` env vars).
Spring Boot will automatically create `velodrift_db`, apply `schema.sql`, and seed `data.sql` on startup. Or run manually:
```sql
SOURCE backend/src/main/resources/schema.sql;
SOURCE backend/src/main/resources/data.sql;
```

## 2. Run Java Spring Boot Backend
```bash
cd backend
mvn spring-boot:run
```
API runs at `http://localhost:8080/api`.

## 3. Run React Frontend
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173`.
The frontend connects automatically to `http://localhost:8080/api` (and includes an automatic Demo Sync Mode if the Java/MySQL backend is not yet started).
