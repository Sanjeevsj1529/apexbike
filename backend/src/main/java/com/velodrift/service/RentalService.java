package com.velodrift.service;

import com.velodrift.dto.CreateRentalRequest;
import com.velodrift.model.Bike;
import com.velodrift.model.Rental;
import com.velodrift.model.Station;
import com.velodrift.repository.BikeRepository;
import com.velodrift.repository.RentalRepository;
import com.velodrift.repository.StationRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.concurrent.ThreadLocalRandom;

@Service
public class RentalService {
    private static final BigDecimal HELMET_FEE = new BigDecimal("8.00");
    private static final BigDecimal INSURANCE_FEE = new BigDecimal("14.00");

    private final RentalRepository rentalRepository;
    private final BikeRepository bikeRepository;
    private final StationRepository stationRepository;
    private final NotificationService notificationService;

    public RentalService(RentalRepository rentalRepository, BikeRepository bikeRepository, StationRepository stationRepository, NotificationService notificationService) {
        this.rentalRepository = rentalRepository;
        this.bikeRepository = bikeRepository;
        this.stationRepository = stationRepository;
        this.notificationService = notificationService;
    }

    @Transactional
    public Rental createRental(CreateRentalRequest req) {
        Bike bike = bikeRepository.findById(req.getBikeId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Motorbike not found"));

        if (!"AVAILABLE".equalsIgnoreCase(bike.getStatus())) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Motorbike is currently out on a ride");
        }

        Station pickup = stationRepository.findById(req.getPickupStationId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Garage hub not found"));

        boolean isDaily = "DAILY".equalsIgnoreCase(req.getPricingMode());
        BigDecimal unitRate = isDaily ? bike.getDailyRate() : bike.getHourlyRate();
        BigDecimal total = unitRate.multiply(BigDecimal.valueOf(req.getDurationUnits()));
        if (req.isHelmetAddon()) total = total.add(HELMET_FEE);
        if (req.isInsuranceAddon()) total = total.add(INSURANCE_FEE);

        bike.setStatus("RENTED");
        bike.setTotalRides(bike.getTotalRides() + 1);
        bikeRepository.save(bike);

        pickup.setAvailableDocks(Math.min(pickup.getTotalDocks(), pickup.getAvailableDocks() + 1));
        stationRepository.save(pickup);

        LocalDateTime now = LocalDateTime.now();
        Rental rental = new Rental();
        rental.setBookingCode("AM-" + ThreadLocalRandom.current().nextInt(1000, 9999));
        rental.setRiderName(req.getRiderName());
        rental.setRiderEmail(req.getRiderEmail());
        rental.setRiderPhone(req.getRiderPhone());
        rental.setLicenseNumber(req.getLicenseNumber() != null ? req.getLicenseNumber() : "MC-VERIFIED");
        rental.setBike(bike);
        rental.setPickupStation(pickup);
        rental.setPricingMode(isDaily ? "DAILY" : "HOURLY");
        rental.setDurationUnits(req.getDurationUnits());
        rental.setHelmetAddon(req.isHelmetAddon());
        rental.setInsuranceAddon(req.isInsuranceAddon());
        rental.setTotalPrice(total);
        rental.setStatus("ACTIVE");
        rental.setStartTime(now);
        rental.setExpectedEndTime(isDaily ? now.plusDays(req.getDurationUnits()) : now.plusHours(req.getDurationUnits()));

        Rental saved = rentalRepository.save(rental);
        notificationService.notifyRentalCreated(saved, req.getLicenseDocName(), req.getIdDocName());
        return saved;
    }

    @Transactional
    public Rental returnBike(Long rentalId, Long returnStationId) {
        Rental rental = rentalRepository.findById(rentalId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Rental not found"));

        if (!"ACTIVE".equalsIgnoreCase(rental.getStatus())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Only active rentals can be returned");
        }

        Station returnStation = stationRepository.findById(returnStationId != null ? returnStationId : rental.getPickupStation().getId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Return garage not found"));

        Bike bike = rental.getBike();
        bike.setStatus("AVAILABLE");
        bike.setStation(returnStation);
        bikeRepository.save(bike);

        returnStation.setAvailableDocks(Math.max(0, returnStation.getAvailableDocks() - 1));
        stationRepository.save(returnStation);

        rental.setReturnStation(returnStation);
        rental.setActualReturnTime(LocalDateTime.now());
        rental.setStatus("COMPLETED");
        Rental saved = rentalRepository.save(rental);
        notificationService.notifyRentalCreated(saved, req.getLicenseDocName(), req.getIdDocName());
        return saved;
    }

    @Transactional
    public Rental cancelRental(Long rentalId) {
        Rental rental = rentalRepository.findById(rentalId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Rental not found"));

        if (!"ACTIVE".equalsIgnoreCase(rental.getStatus())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Rental is already closed");
        }

        Bike bike = rental.getBike();
        bike.setStatus("AVAILABLE");
        bikeRepository.save(bike);

        rental.setStatus("CANCELLED");
        rental.setActualReturnTime(LocalDateTime.now());
        Rental saved = rentalRepository.save(rental);
        notificationService.notifyRentalCreated(saved, req.getLicenseDocName(), req.getIdDocName());
        return saved;
    }
}
