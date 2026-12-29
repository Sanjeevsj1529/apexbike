package com.velodrift.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "full_name", nullable = false, length = 120)
    private String fullName;

    @Column(nullable = false, unique = true, length = 160)
    private String email;

    @Column(nullable = false, length = 30)
    private String phone;

    @Column(name = "password_hash", nullable = false)
    private String passwordHash;

    @Column(name = "license_number", length = 50)
    private String licenseNumber;

    @Column(name = "license_doc_name", length = 255)
    private String licenseDocName;

    @Column(name = "id_doc_name", length = 255)
    private String idDocName;

    @Column(nullable = false, length = 20)
    private String role = "CUSTOMER";

    @Column(name = "membership_tier", nullable = false, length = 20)
    private String membershipTier = "FREE";

    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public String getPasswordHash() { return passwordHash; }
    public void setPasswordHash(String passwordHash) { this.passwordHash = passwordHash; }
    public String getLicenseNumber() { return licenseNumber; }
    public void setLicenseNumber(String licenseNumber) { this.licenseNumber = licenseNumber; }
    public String getLicenseDocName() { return licenseDocName; }
    public void setLicenseDocName(String licenseDocName) { this.licenseDocName = licenseDocName; }
    public String getIdDocName() { return idDocName; }
    public void setIdDocName(String idDocName) { this.idDocName = idDocName; }
    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }
    public String getMembershipTier() { return membershipTier; }
    public void setMembershipTier(String membershipTier) { this.membershipTier = membershipTier; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
