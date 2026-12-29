package com.velodrift.controller;

import com.velodrift.dto.CreateBikeRequest;
import com.velodrift.model.Bike;
import com.velodrift.model.Station;
import com.velodrift.repository.BikeRepository;
import com.velodrift.repository.StationRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/bikes")
public class BikeController {
    private final BikeRepository bikeRepository;
    private final StationRepository stationRepository;

    public BikeController(BikeRepository bikeRepository, StationRepository stationRepository) {
        this.bikeRepository = bikeRepository;
        this.stationRepository = stationRepository;
    }

    @GetMapping
    public List<Bike> listBikes(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) Long stationId,
            @RequestParam(required = false) String search) {
        return bikeRepository.findAll().stream()
                .filter(b -> category == null || category.isBlank() || "ALL".equalsIgnoreCase(category) || b.getCategory().equalsIgnoreCase(category))
                .filter(b -> status == null || status.isBlank() || "ALL".equalsIgnoreCase(status) || b.getStatus().equalsIgnoreCase(status))
                .filter(b -> stationId == null || (b.getStation() != null && b.getStation().getId().equals(stationId)))
                .filter(b -> search == null || search.isBlank()
                        || b.getName().toLowerCase().contains(search.toLowerCase())
                        || b.getBrand().toLowerCase().contains(search.toLowerCase()))
                .toList();
    }

    @GetMapping("/{id}")
    public Bike getBike(@PathVariable Long id) {
        return bikeRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Motorbike not found"));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Bike createBike(@RequestBody CreateBikeRequest req) {
        Station station = stationRepository.findById(req.getStationId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Garage hub not found"));
        Bike bike = new Bike();
        bike.setName(req.getName());
        bike.setBrand(req.getBrand());
        bike.setCategory(req.getCategory().toUpperCase());
        bike.setHourlyRate(req.getHourlyRate());
        bike.setDailyRate(req.getDailyRate());
        bike.setEngineCc(req.getEngineCc());
        bike.setHorsepower(req.getHorsepower());
        bike.setGearbox(req.getGearbox() != null ? req.getGearbox() : "6-Speed Manual");
        bike.setTopSpeedKmh(req.getTopSpeedKmh());
        bike.setMileageKmpl(req.getMileageKmpl());
        bike.setWeightKg(req.getWeightKg());
        bike.setStatus("AVAILABLE");
        bike.setStation(station);
        bike.setImageUrl(req.getImageUrl() != null ? req.getImageUrl() : "/images/moto-sport.png");
        bike.setAccentColor(req.getAccentColor() != null ? req.getAccentColor() : "#DC2626");
        bike.setDescription(req.getDescription());
        return bikeRepository.save(bike);
    }

    @PutMapping("/{id}")
    public Bike updateBike(@PathVariable Long id, @RequestBody CreateBikeRequest req) {
        Bike bike = bikeRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Motorbike not found"));
        if (req.getName() != null && !req.getName().isBlank()) bike.setName(req.getName());
        if (req.getBrand() != null && !req.getBrand().isBlank()) bike.setBrand(req.getBrand());
        if (req.getCategory() != null && !req.getCategory().isBlank()) bike.setCategory(req.getCategory().toUpperCase());
        if (req.getHourlyRate() != null) bike.setHourlyRate(req.getHourlyRate());
        if (req.getDailyRate() != null) bike.setDailyRate(req.getDailyRate());
        if (req.getEngineCc() >= 0) bike.setEngineCc(req.getEngineCc());
        if (req.getHorsepower() >= 0) bike.setHorsepower(req.getHorsepower());
        if (req.getGearbox() != null && !req.getGearbox().isBlank()) bike.setGearbox(req.getGearbox());
        if (req.getTopSpeedKmh() > 0) bike.setTopSpeedKmh(req.getTopSpeedKmh());
        if (req.getMileageKmpl() >= 0) bike.setMileageKmpl(req.getMileageKmpl());
        if (req.getWeightKg() > 0) bike.setWeightKg(req.getWeightKg());
        if (req.getDescription() != null) bike.setDescription(req.getDescription());
        if (req.getImageUrl() != null && !req.getImageUrl().isBlank()) bike.setImageUrl(req.getImageUrl());
        if (req.getStationId() != null) {
            Station station = stationRepository.findById(req.getStationId())
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Garage hub not found"));
            bike.setStation(station);
        }
        return bikeRepository.save(bike);
    }

    @PatchMapping("/{id}/status")
    public Bike updateStatus(@PathVariable Long id, @RequestBody Map<String, String> body) {
        Bike bike = bikeRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Motorbike not found"));
        String nextStatus = body.get("status");
        if (nextStatus != null && !nextStatus.isBlank()) {
            bike.setStatus(nextStatus.toUpperCase());
        }
        return bikeRepository.save(bike);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteBike(@PathVariable Long id) {
        bikeRepository.deleteById(id);
    }
}
