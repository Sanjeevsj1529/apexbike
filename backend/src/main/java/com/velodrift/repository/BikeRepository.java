package com.velodrift.repository;

import com.velodrift.model.Bike;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface BikeRepository extends JpaRepository<Bike, Long> {
    List<Bike> findByCategoryIgnoreCase(String category);
    List<Bike> findByStatusIgnoreCase(String status);
    List<Bike> findByStationId(Long stationId);
}
