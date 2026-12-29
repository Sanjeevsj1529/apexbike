package com.velodrift.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "owner_notifications")
public class OwnerNotification {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "recipient_email", nullable = false, length = 160)
    private String recipientEmail;

    @Column(name = "event_type", nullable = false, length = 30)
    private String eventType; // RENTAL_CREATED or RIDER_REGISTERED

    @Column(nullable = false, length = 255)
    private String subject;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String message;

    @Column(name = "rider_name", length = 120)
    private String riderName;

    @Column(name = "rider_email", length = 160)
    private String riderEmail;

    @Column(name = "license_number", length = 50)
    private String licenseNumber;

    @Column(name = "license_doc_name", length = 255)
    private String licenseDocName;

    @Column(name = "id_doc_name", length = 255)
    private String idDocName;

    @Column(name = "booking_code", length = 24)
    private String bookingCode;

    @Column(name = "delivered_via_smtp", nullable = false)
    private boolean deliveredViaSmtp = false;

    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getRecipientEmail() { return recipientEmail; }
    public void setRecipientEmail(String recipientEmail) { this.recipientEmail = recipientEmail; }
    public String getEventType() { return eventType; }
    public void setEventType(String eventType) { this.eventType = eventType; }
    public String getSubject() { return subject; }
    public void setSubject(String subject) { this.subject = subject; }
    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
    public String getRiderName() { return riderName; }
    public void setRiderName(String riderName) { this.riderName = riderName; }
    public String getRiderEmail() { return riderEmail; }
    public void setRiderEmail(String riderEmail) { this.riderEmail = riderEmail; }
    public String getLicenseNumber() { return licenseNumber; }
    public void setLicenseNumber(String licenseNumber) { this.licenseNumber = licenseNumber; }
    public String getLicenseDocName() { return licenseDocName; }
    public void setLicenseDocName(String licenseDocName) { this.licenseDocName = licenseDocName; }
    public String getIdDocName() { return idDocName; }
    public void setIdDocName(String idDocName) { this.idDocName = idDocName; }
    public String getBookingCode() { return bookingCode; }
    public void setBookingCode(String bookingCode) { this.bookingCode = bookingCode; }
    public boolean isDeliveredViaSmtp() { return deliveredViaSmtp; }
    public void setDeliveredViaSmtp(boolean deliveredViaSmtp) { this.deliveredViaSmtp = deliveredViaSmtp; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
