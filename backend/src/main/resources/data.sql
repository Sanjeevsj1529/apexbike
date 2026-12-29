-- Seed data for ApexRide Geared Motorbike Rental System (9 Shops + Owner Admin, zero dummy rentals)
INSERT IGNORE INTO stations (id, code, name, address, district, map_x, map_y, total_docks, available_docks) VALUES
(1, 'BLR-01', 'Indiranagar Moto Hub', '100 Feet Rd, Indiranagar', 'Bengaluru', 48.0, 44.0, 24, 9),
(2, 'MUM-02', 'Bandra West Paddock', 'Carter Rd Promenade', 'Mumbai', 24.0, 66.0, 18, 7),
(3, 'DEL-03', 'Connaught Garage', 'Outer Circle Block B', 'New Delhi', 74.0, 28.0, 20, 8),
(4, 'GGN-04', 'CyberHub Moto Lounge', 'DLF Phase 2', 'Gurugram', 22.0, 26.0, 16, 6),
(5, 'GOA-05', 'Anjuna Coastal Depot', 'Chapora Fort Rd', 'Goa', 78.0, 70.0, 14, 5),
(6, 'PUN-06', 'Koregaon Park Garage', 'Lane 7, Koregaon Park', 'Pune', 36.0, 52.0, 18, 6),
(7, 'HYD-07', 'Jubilee Hills Paddock', 'Road No. 36, Jubilee Hills', 'Hyderabad', 56.0, 62.0, 20, 8),
(8, 'CHN-08', 'ECR Coastal Riders Hub', 'East Coast Rd, Thiruvanmiyur', 'Chennai', 64.0, 80.0, 16, 5),
(9, 'JAI-09', 'MI Road Heritage Depot', 'Mirza Ismail Rd, Panch Batti', 'Jaipur', 40.0, 22.0, 14, 6);

INSERT IGNORE INTO users (id, full_name, email, phone, password_hash, license_number, role, membership_tier) VALUES
(1, 'Sanjeev Jorapur', 'sanjeevjorapur28@gmail.com', '+91-98000-00001', 'admin123', 'OWNER-ADMIN', 'ADMIN', 'FLEET_VIP');

INSERT IGNORE INTO bikes (id, name, brand, category, hourly_rate, daily_rate, engine_cc, horsepower, gearbox, top_speed_kmh, mileage_kmpl, weight_kg, status, station_id, image_url, accent_color, description, rating, total_rides) VALUES
(1, 'Royal Enfield Himalayan 450', 'Royal Enfield', 'ADVENTURE', 249.00, 1499.00, 452, 40, '6-Speed Slipper', 155, 30, 196.0, 'AVAILABLE', 1, '/images/fleet/himalayan-450.jpg', '#06B6D4', 'Sherpa 452 liquid-cooled adventure tourer built for mountain passes and highway miles.', 4.9, 0),
(2, 'Royal Enfield Continental GT 650', 'Royal Enfield', 'CRUISER', 299.00, 1899.00, 648, 47, '6-Speed Manual', 170, 24, 211.0, 'AVAILABLE', 2, '/images/fleet/continental-gt-650.jpg', '#06B6D4', 'Parallel-twin cafe racer with clip-on bars, twin upswept exhausts, and classic silhouette.', 4.9, 0),
(3, 'KTM 390 Duke Gen-3', 'KTM', 'STREET', 219.00, 1299.00, 399, 45, '6-Speed Quickshift', 172, 28, 168.0, 'AVAILABLE', 6, '/images/fleet/ktm-390-duke.jpg', '#06B6D4', 'Razor-sharp streetfighter with bidirectional quickshifter, launch control, and WP Apex forks.', 4.8, 0),
(4, 'Harley-Davidson X440', 'Harley-Davidson', 'CRUISER', 229.00, 1399.00, 440, 27, '6-Speed Manual', 145, 32, 190.0, 'AVAILABLE', 3, '/images/fleet/harley-x440.jpg', '#06B6D4', 'Torquey long-stroke single cruiser with USD forks and signature thump.', 4.7, 0),
(5, 'Royal Enfield Scram 411', 'Royal Enfield', 'ADVENTURE', 199.00, 1199.00, 411, 24, '5-Speed Manual', 135, 29, 185.0, 'AVAILABLE', 5, '/images/fleet/scram-411.jpg', '#06B6D4', 'Agile scrambler tuned for city potholes, coastal trails, and weekend escapes.', 4.8, 0),
(6, 'BMW G 310 GS', 'BMW Motorrad', 'ADVENTURE', 259.00, 1599.00, 313, 34, '6-Speed Manual', 143, 30, 175.0, 'AVAILABLE', 4, '/images/fleet/bmw-g310gs.jpg', '#06B6D4', 'Lightweight adventure machine with upright ergonomics and long-travel suspension.', 4.9, 0),
(7, 'Ducati Panigale V4 S', 'Ducati', 'SPORT', 799.00, 4999.00, 1103, 214, '6-Speed Quickshift', 299, 13, 195.0, 'AVAILABLE', 7, '/images/fleet/ducati-panigale-v4.jpg', '#06B6D4', 'Flagship Italian V4 superbike with Ohlins electronic suspension and biplane winglets.', 5.0, 0),
(8, 'Kawasaki Ninja ZX-6R', 'Kawasaki', 'SPORT', 499.00, 3199.00, 636, 129, '6-Speed Slipper', 260, 18, 196.0, 'AVAILABLE', 8, '/images/fleet/kawasaki-zx6r.jpg', '#06B6D4', 'High-revving 636cc inline-four supersport engineered for fast highway sweepers.', 4.9, 0),
(9, 'Yamaha MT-09 SP', 'Yamaha', 'STREET', 449.00, 2799.00, 890, 119, '6-Speed Quickshift', 235, 20, 189.0, 'AVAILABLE', 9, '/images/fleet/yamaha-mt09.jpg', '#06B6D4', 'CP3 triple-cylinder streetfighter with KYB gold forks and Ohlins rear shock.', 4.8, 0),
(10, 'Triumph Tiger 900 Rally', 'Triumph', 'TOURING', 549.00, 3499.00, 888, 108, '6-Speed ShiftAssist', 215, 21, 201.0, 'AVAILABLE', 1, '/images/fleet/triumph-tiger-900.jpg', '#06B6D4', 'T-plane triple adventure tourer with heated grips, cruise control, and Brembo Stylema.', 4.9, 0),
(11, 'Aprilia SR 160 Race', 'Aprilia', 'SCOOTY', 129.00, 749.00, 160, 11, 'CVT Automatic', 105, 42, 122.0, 'AVAILABLE', 1, '/images/fleet/aprilia-sr160.jpg', '#06B6D4', 'Sporty 160cc automatic scooter with 14-inch alloy wheels and crisp city agility.', 4.8, 0),
(12, 'Ather 450X Apex', 'Ather', 'SCOOTY', 119.00, 649.00, 0, 9, 'Electric Direct Drive', 100, 110, 111.0, 'AVAILABLE', 2, '/images/fleet/ather-450x.jpg', '#06B6D4', 'High-torque electric smart scooter with Warp+ mode and 110 km true range.', 4.9, 0),
(13, 'Vespa SXL 150', 'Vespa', 'SCOOTY', 119.00, 699.00, 149, 10, 'CVT Automatic', 95, 45, 115.0, 'AVAILABLE', 4, '/images/fleet/vespa-sxl150.jpg', '#06B6D4', 'Iconic Italian monocoque steel-body scooter for effortless city cruising.', 4.7, 0),
(14, 'Trek Domane AL 2', 'Trek', 'CYCLE', 79.00, 349.00, 0, 1, '16-Speed Shimano Claris', 42, 0, 9.6, 'AVAILABLE', 1, '/images/fleet/trek-domane.jpg', '#06B6D4', 'Lightweight Alpha Aluminum endurance road cycle with carbon fork and disc brakes.', 4.8, 0),
(15, 'Hero Lectro C7+ E-Cycle', 'Hero Lectro', 'CYCLE', 89.00, 399.00, 0, 1, '7-Speed Pedal Assist', 32, 65, 21.0, 'AVAILABLE', 3, '/images/fleet/hero-lectro.jpg', '#06B6D4', 'Urban electric bicycle with 65 km pedal-assist range and detachable battery.', 4.7, 0),
(16, 'Honda Activa 6G', 'Honda', 'SCOOTY', 89.00, 499.00, 109, 8, 'V-Matic Automatic', 85, 50, 106.0, 'AVAILABLE', 1, '/images/fleet/honda-activa.jpg', '#06B6D4', 'India''s most trusted 110cc city scooty with silent ACG start and telescopic suspension.', 4.9, 0),
(17, 'Honda Dio Sports', 'Honda', 'SCOOTY', 95.00, 529.00, 109, 8, 'V-Matic Automatic', 88, 48, 103.0, 'AVAILABLE', 6, '/images/fleet/honda-dio.jpg', '#06B6D4', 'Youthful sporty moto-scooter with LED headlamp, digital meter, and sharp handling.', 4.8, 0),
(18, 'Suzuki Access 125', 'Suzuki', 'SCOOTY', 99.00, 549.00, 124, 9, 'CVT Automatic', 92, 48, 103.0, 'AVAILABLE', 7, '/images/fleet/suzuki-access.jpg', '#06B6D4', 'Peppy 125cc commuter scooty with wide floorboard and chrome-accented styling.', 4.8, 0);
