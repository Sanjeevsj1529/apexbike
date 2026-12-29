-- ApexMoto MySQL 8.x Relational Schema (Geared Motorbike Rental System)
CREATE DATABASE IF NOT EXISTS velodrift_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE velodrift_db;

CREATE TABLE IF NOT EXISTS stations (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    code VARCHAR(20) NOT NULL UNIQUE,
    name VARCHAR(120) NOT NULL,
    address VARCHAR(255) NOT NULL,
    district VARCHAR(80) NOT NULL,
    map_x DOUBLE NOT NULL,
    map_y DOUBLE NOT NULL,
    total_docks INT NOT NULL,
    available_docks INT NOT NULL
);

CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(120) NOT NULL,
    email VARCHAR(160) NOT NULL UNIQUE,
    phone VARCHAR(30) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    license_number VARCHAR(50),
    license_doc_name VARCHAR(255),
    id_doc_name VARCHAR(255),
    role VARCHAR(20) NOT NULL DEFAULT 'CUSTOMER',
    membership_tier VARCHAR(20) NOT NULL DEFAULT 'FREE',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS owner_notifications (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    recipient_email VARCHAR(160) NOT NULL,
    event_type VARCHAR(30) NOT NULL,
    subject VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    rider_name VARCHAR(120),
    rider_email VARCHAR(160),
    license_number VARCHAR(50),
    license_doc_name VARCHAR(255),
    id_doc_name VARCHAR(255),
    booking_code VARCHAR(24),
    delivered_via_smtp BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS bikes (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    brand VARCHAR(80) NOT NULL,
    category VARCHAR(30) NOT NULL,
    hourly_rate DECIMAL(8,2) NOT NULL,
    daily_rate DECIMAL(8,2) NOT NULL,
    engine_cc INT NOT NULL,
    horsepower INT NOT NULL,
    gearbox VARCHAR(30) NOT NULL DEFAULT '6-Speed Manual',
    top_speed_kmh INT NOT NULL,
    mileage_kmpl INT NOT NULL,
    weight_kg DOUBLE NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'AVAILABLE',
    station_id BIGINT NOT NULL,
    image_url VARCHAR(255) NOT NULL,
    accent_color VARCHAR(20) NOT NULL DEFAULT '#DC2626',
    description TEXT,
    rating DOUBLE NOT NULL DEFAULT 4.9,
    total_rides INT NOT NULL DEFAULT 0,
    CONSTRAINT fk_bike_station FOREIGN KEY (station_id) REFERENCES stations(id)
);

CREATE TABLE IF NOT EXISTS rentals (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    booking_code VARCHAR(24) NOT NULL UNIQUE,
    rider_name VARCHAR(120) NOT NULL,
    rider_email VARCHAR(160) NOT NULL,
    rider_phone VARCHAR(30) NOT NULL,
    license_number VARCHAR(40) NOT NULL DEFAULT 'DL-VERIFIED',
    bike_id BIGINT NOT NULL,
    pickup_station_id BIGINT NOT NULL,
    return_station_id BIGINT,
    pricing_mode VARCHAR(16) NOT NULL,
    duration_units INT NOT NULL,
    helmet_addon BOOLEAN NOT NULL DEFAULT FALSE,
    insurance_addon BOOLEAN NOT NULL DEFAULT FALSE,
    total_price DECIMAL(10,2) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'ACTIVE',
    start_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expected_end_time TIMESTAMP NULL,
    actual_return_time TIMESTAMP NULL,
    CONSTRAINT fk_rental_bike FOREIGN KEY (bike_id) REFERENCES bikes(id),
    CONSTRAINT fk_rental_pickup FOREIGN KEY (pickup_station_id) REFERENCES stations(id),
    CONSTRAINT fk_rental_return FOREIGN KEY (return_station_id) REFERENCES stations(id)
);
