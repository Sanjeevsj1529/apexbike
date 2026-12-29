package com.velodrift.controller;

import com.velodrift.model.User;
import com.velodrift.repository.UserRepository;
import com.velodrift.service.NotificationService;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final UserRepository userRepository;
    private final NotificationService notificationService;

    public AuthController(UserRepository userRepository, NotificationService notificationService) {
        this.userRepository = userRepository;
        this.notificationService = notificationService;
    }

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public User register(@RequestBody Map<String, String> body) {
        String email = body.getOrDefault("email", "").trim().toLowerCase();
        if (email.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Email is required");
        }
        if (userRepository.findByEmailIgnoreCase(email).isPresent()) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Account already exists");
        }
        User user = new User();
        user.setFullName(body.getOrDefault("fullName", "Rider"));
        user.setEmail(email);
        user.setPhone(body.getOrDefault("phone", ""));
        user.setPasswordHash(body.getOrDefault("password", ""));
        user.setLicenseNumber(body.getOrDefault("licenseNumber", ""));
        user.setLicenseDocName(body.getOrDefault("licenseDocName", ""));
        user.setIdDocName(body.getOrDefault("idDocName", ""));
        user.setRole("CUSTOMER");
        user.setMembershipTier("PRO_RIDER");
        User saved = userRepository.save(user);
        notificationService.notifyRiderRegistered(saved);
        return saved;
    }

    @PostMapping("/login")
    public User login(@RequestBody Map<String, String> body) {
        String email = body.getOrDefault("email", "").trim();
        String password = body.getOrDefault("password", "");
        User user = userRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password"));
        if (!user.getPasswordHash().equals(password)) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid email or password");
        }
        return user;
    }
}
