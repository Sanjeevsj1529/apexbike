package com.velodrift.repository;

import com.velodrift.model.Rental;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface RentalRepository extends JpaRepository<Rental, Long> {
    List<Rental> findAllByOrderByStartTimeDesc();
    List<Rental> findByRiderEmailIgnoreCaseOrderByStartTimeDesc(String riderEmail);
}
