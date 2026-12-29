# Requirements — VeloDrift Bike Rental System

## Functional Requirements
1. **MySQL Relational Schema (`velodrift_db`)**
   - `stations`: Docking hubs with coordinates, total docks, and available docks.
   - `bikes`: Fleet inventory with category (`ELECTRIC`, `ROAD`, `MOUNTAIN`, `CITY`, `CARGO`), hourly/daily rates, battery/range/speed/weight specs, status (`AVAILABLE`, `RENTED`, `MAINTENANCE`), and station assignment.
   - `users`: Rider and Admin accounts with membership tiers.
   - `rentals`: Transactional bookings with unique booking code, pickup/return stations, pricing mode (`HOURLY`, `DAILY`), add-ons (`helmet_addon`, `insurance_addon`), total price, and lifecycle status (`ACTIVE`, `RESERVED`, `COMPLETED`, `CANCELLED`).
   - `reviews`: Rider ratings and feedback per bike model.

2. **Java Spring Boot REST API**
   - `GET /api/bikes` (filter by category, status, stationId, search query) & `GET /api/bikes/{id}`
   - `POST /api/bikes`, `PUT /api/bikes/{id}`, `PATCH /api/bikes/{id}/status`, `DELETE /api/bikes/{id}`
   - `GET /api/stations`
   - `GET /api/rentals`, `GET /api/rentals/user`, `POST /api/rentals`, `POST /api/rentals/{id}/return`, `POST /api/rentals/{id}/cancel`
   - `GET /api/analytics/summary`
   - `POST /api/auth/register`, `POST /api/auth/login`

3. **Interactive Landing Page (`/`)**
   - Sticky navigation bar with live fleet badge and direct "Open Rental System" CTA.
   - Interactive Hero with animated speed canvas, telemetry toggle, and 3D tilt bike showcase.
   - Interactive Bike Category Explorer with animated spec bars and direct category deep-link to `/app`.
   - Interactive Trip & Fare Estimator (duration slider, hourly/daily toggle, add-ons, station selector).
   - Interactive SVG City Station Map with clickable hubs and animated route paths.
   - Smooth page transition / redirect into `/app`.

4. **Bike Rental System (`/app`)**
   - **Fleet Catalog**: Search, category chips, station filter, price cap slider, availability toggle, bike detail modal.
   - **Booking Flow**: Pickup & return station selection, duration, add-ons, live price breakdown, instant booking confirmation with code.
   - **My Rides**: Active & historical rentals, live elapsed/remaining indicator, Return Bike (with return station choice), Cancel Booking.
   - **Stations Hub**: Live dock capacity bars and station-specific bike filtering.
   - **Admin Console**: Fleet KPIs, revenue & category breakdown chart, add new bike form, status management (`AVAILABLE` / `MAINTENANCE`).
   - **Resilient API Client**: Connects directly to `http://localhost:8080/api` (Java + MySQL) with an automatic demo-sync fallback if the backend is offline, clearly indicating live vs demo mode.
