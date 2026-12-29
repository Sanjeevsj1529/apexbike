package com.velodrift.repository;

import com.velodrift.model.OwnerNotification;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface NotificationRepository extends JpaRepository<OwnerNotification, Long> {
    List<OwnerNotification> findAllByOrderByCreatedAtDesc();
}
