package com.velodrift.controller;

import com.velodrift.model.OwnerNotification;
import com.velodrift.repository.NotificationRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {
    private final NotificationRepository notificationRepository;

    public NotificationController(NotificationRepository notificationRepository) {
        this.notificationRepository = notificationRepository;
    }

    @GetMapping
    public List<OwnerNotification> listNotifications() {
        return notificationRepository.findAllByOrderByCreatedAtDesc();
    }
}
