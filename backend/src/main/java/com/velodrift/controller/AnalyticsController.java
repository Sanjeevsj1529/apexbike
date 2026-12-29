package com.velodrift.controller;

import com.velodrift.model.Bike;
import com.velodrift.model.Rental;
import com.velodrift.repository.BikeRepository;
import com.velodrift.repository.RentalRepository;
import com.velodrift.repository.StationRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.math.BigDecimal;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/analytics")
public class AnalyticsController {
    private final BikeRepository bikeRepository;
    private final RentalRepository rentalRepository;
    private final StationRepository stationRepository;

    public AnalyticsController(BikeRepository bikeRepository, RentalRepository rentalRepository, StationRepository stationRepository) {
        this.bikeRepository = bikeRepository;
        this.rentalRepository = rentalRepository;
        this.stationRepository = stationRepository;
    }

    @GetMapping("/summary")
    public Map<String, Object> getSummary() {
        List<Bike> bikes = bikeRepository.findAll();
        List<Rental> rentals = rentalRepository.findAll();

        long availableBikes = bikes.stream().filter(b -> "AVAILABLE".equalsIgnoreCase(b.getStatus())).count();
        long rentedBikes = bikes.stream().filter(b -> "RENTED".equalsIgnoreCase(b.getStatus())).count();
        long maintenanceBikes = bikes.stream().filter(b -> "MAINTENANCE".equalsIgnoreCase(b.getStatus())).count();
        long activeRentals = rentals.stream().filter(r -> "ACTIVE".equalsIgnoreCase(r.getStatus())).count();

        BigDecimal totalRevenue = rentals.stream()
                .filter(r -> !"CANCELLED".equalsIgnoreCase(r.getStatus()))
                .map(Rental::getTotalPrice)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        double utilization = bikes.isEmpty() ? 0.0 : (rentedBikes * 100.0) / bikes.size();

        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("totalBikes", bikes.size());
        summary.put("availableBikes", availableBikes);
        summary.put("rentedBikes", rentedBikes);
        summary.put("maintenanceBikes", maintenanceBikes);
        summary.put("activeRentals", activeRentals);
        summary.put("totalRentals", rentals.size());
        summary.put("totalStations", stationRepository.count());
        summary.put("totalRevenue", totalRevenue);
        summary.put("utilizationPercent", Math.round(utilization * 10.0) / 10.0);
        return summary;
    }
}
