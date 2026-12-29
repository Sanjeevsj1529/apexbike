package com.velodrift.controller;

import com.velodrift.dto.CreateRentalRequest;
import com.velodrift.model.Rental;
import com.velodrift.repository.RentalRepository;
import com.velodrift.service.RentalService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/rentals")
public class RentalController {
    private final RentalRepository rentalRepository;
    private final RentalService rentalService;

    public RentalController(RentalRepository rentalRepository, RentalService rentalService) {
        this.rentalRepository = rentalRepository;
        this.rentalService = rentalService;
    }

    @GetMapping
    public List<Rental> listRentals(@RequestParam(required = false) String email) {
        if (email != null && !email.isBlank()) {
            return rentalRepository.findByRiderEmailIgnoreCaseOrderByStartTimeDesc(email);
        }
        return rentalRepository.findAllByOrderByStartTimeDesc();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Rental createRental(@Valid @RequestBody CreateRentalRequest request) {
        return rentalService.createRental(request);
    }

    @PostMapping("/{id}/return")
    public Rental returnBike(@PathVariable Long id, @RequestBody(required = false) Map<String, Long> body) {
        Long returnStationId = body != null ? body.get("returnStationId") : null;
        return rentalService.returnBike(id, returnStationId);
    }

    @PostMapping("/{id}/cancel")
    public Rental cancelRental(@PathVariable Long id) {
        return rentalService.cancelRental(id);
    }
}
