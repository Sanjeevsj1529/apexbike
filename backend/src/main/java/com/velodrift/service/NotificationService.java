package com.velodrift.service;

import com.velodrift.model.OwnerNotification;
import com.velodrift.model.Rental;
import com.velodrift.model.User;
import com.velodrift.repository.NotificationRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class NotificationService {
    private static final Logger log = LoggerFactory.getLogger(NotificationService.class);

    @Value("${app.owner.email:sanjeevjorapur28@gmail.com}")
    private String ownerEmail;

    private final NotificationRepository notificationRepository;
    private final JavaMailSender mailSender;

    public NotificationService(NotificationRepository notificationRepository, JavaMailSender mailSender) {
        this.notificationRepository = notificationRepository;
        this.mailSender = mailSender;
    }

    public OwnerNotification notifyRiderRegistered(User user) {
        String subject = "[ApexRide] New Rider Registered + Docs: " + user.getFullName();
        String body = String.format(
                "New rider registered on ApexRide:%nName: %s%nEmail: %s%nPhone: %s%nLicense #: %s%nLicense Doc: %s%nGovt ID Doc: %s",
                user.getFullName(),
                user.getEmail(),
                user.getPhone(),
                user.getLicenseNumber(),
                user.getLicenseDocName(),
                user.getIdDocName()
        );

        OwnerNotification n = new OwnerNotification();
        n.setRecipientEmail(ownerEmail);
        n.setEventType("RIDER_REGISTERED");
        n.setSubject(subject);
        n.setMessage(body);
        n.setRiderName(user.getFullName());
        n.setRiderEmail(user.getEmail());
        n.setLicenseNumber(user.getLicenseNumber());
        n.setLicenseDocName(user.getLicenseDocName());
        n.setIdDocName(user.getIdDocName());
        n.setDeliveredViaSmtp(trySendEmail(subject, body));
        return notificationRepository.save(n);
    }

    public OwnerNotification notifyRentalCreated(Rental rental, String licenseDocName, String idDocName) {
        String subject = "[ApexRide] New Motorcycle Rental " + rental.getBookingCode() + " - " + rental.getBike().getName();
        String body = String.format(
                "New motorcycle booking on ApexRide:%nBooking Code: %s%nMotorcycle: %s (%dcc)%nPickup Shop: %s (%s)%n" +
                "Rider: %s (%s | %s)%nDriving License #: %s%nUploaded Docs: License=%s, ID=%s%nDuration: %d %s%nTotal: INR %s",
                rental.getBookingCode(),
                rental.getBike().getName(),
                rental.getBike().getEngineCc(),
                rental.getPickupStation().getName(),
                rental.getPickupStation().getDistrict(),
                rental.getRiderName(),
                rental.getRiderEmail(),
                rental.getRiderPhone(),
                rental.getLicenseNumber(),
                licenseDocName != null ? licenseDocName : "On-File",
                idDocName != null ? idDocName : "On-File",
                rental.getDurationUnits(),
                rental.getPricingMode(),
                rental.getTotalPrice().toPlainString()
        );

        OwnerNotification n = new OwnerNotification();
        n.setRecipientEmail(ownerEmail);
        n.setEventType("RENTAL_CREATED");
        n.setSubject(subject);
        n.setMessage(body);
        n.setRiderName(rental.getRiderName());
        n.setRiderEmail(rental.getRiderEmail());
        n.setLicenseNumber(rental.getLicenseNumber());
        n.setLicenseDocName(licenseDocName);
        n.setIdDocName(idDocName);
        n.setBookingCode(rental.getBookingCode());
        n.setDeliveredViaSmtp(trySendEmail(subject, body));
        return notificationRepository.save(n);
    }

    private boolean trySendEmail(String subject, String body) {
        try {
            SimpleMailMessage msg = new SimpleMailMessage();
            msg.setTo(ownerEmail);
            msg.setSubject(subject);
            msg.setText(body);
            mailSender.send(msg);
            log.info("Owner notification email sent to {}", ownerEmail);
            return true;
        } catch (Exception ex) {
            log.info("Owner notification logged in MySQL for {} (SMTP not configured: {})", ownerEmail, ex.getMessage());
            return false;
        }
    }
}
