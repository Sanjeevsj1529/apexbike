package com.velodrift.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "rentals")
public class Rental {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "booking_code", nullable = false, unique = true, length = 24)
    private String bookingCode;

    @Column(name = "rider_name", nullable = false, length = 120)
    private String riderName;

    @Column(name = "rider_email", nullable = false, length = 160)
    private String riderEmail;

    @Column(name = "rider_phone", nullable = false, length = 30)
    private String riderPhone;

    @Column(name = "license_number", nullable = false, length = 40)
    private String licenseNumber = "MC-VERIFIED";

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "bike_id", nullable = false)
    private Bike bike;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "pickup_station_id", nullable = false)
    private Station pickupStation;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "return_station_id")
    private Station returnStation;

    @Column(name = "pricing_mode", nullable = false, length = 16)
    private String pricingMode;

    @Column(name = "duration_units", nullable = false)
    private int durationUnits;

    @Column(name = "helmet_addon", nullable = false)
    private boolean helmetAddon;

    @Column(name = "insurance_addon", nullable = false)
    private boolean insuranceAddon;

    @Column(name = "total_price", nullable = false, precision = 10, scale = 2)
    private BigDecimal totalPrice;

    @Column(nullable = false, length = 20)
    private String status = "ACTIVE";

    @Column(name = "start_time")
    private LocalDateTime startTime = LocalDateTime.now();

    @Column(name = "expected_end_time")
    private LocalDateTime expectedEndTime;

    @Column(name = "actual_return_time")
    private LocalDateTime actualReturnTime;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getBookingCode() { return bookingCode; }
    public void setBookingCode(String bookingCode) { this.bookingCode = bookingCode; }
    public String getRiderName() { return riderName; }
    public void setRiderName(String riderName) { this.riderName = riderName; }
    public String getRiderEmail() { return riderEmail; }
    public void setRiderEmail(String riderEmail) { this.riderEmail = riderEmail; }
    public String getRiderPhone() { return riderPhone; }
    public void setRiderPhone(String riderPhone) { this.riderPhone = riderPhone; }
    public String getLicenseNumber() { return licenseNumber; }
    public void setLicenseNumber(String licenseNumber) { this.licenseNumber = licenseNumber; }
    public Bike getBike() { return bike; }
    public void setBike(Bike bike) { this.bike = bike; }
    public Station getPickupStation() { return pickupStation; }
    public void setPickupStation(Station pickupStation) { this.pickupStation = pickupStation; }
    public Station getReturnStation() { return returnStation; }
    public void setReturnStation(Station returnStation) { this.returnStation = returnStation; }
    public String getPricingMode() { return pricingMode; }
    public void setPricingMode(String pricingMode) { this.pricingMode = pricingMode; }
    public int getDurationUnits() { return durationUnits; }
    public void setDurationUnits(int durationUnits) { this.durationUnits = durationUnits; }
    public boolean isHelmetAddon() { return helmetAddon; }
    public void setHelmetAddon(boolean helmetAddon) { this.helmetAddon = helmetAddon; }
    public boolean isInsuranceAddon() { return insuranceAddon; }
    public void setInsuranceAddon(boolean insuranceAddon) { this.insuranceAddon = insuranceAddon; }
    public BigDecimal getTotalPrice() { return totalPrice; }
    public void setTotalPrice(BigDecimal totalPrice) { this.totalPrice = totalPrice; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public LocalDateTime getStartTime() { return startTime; }
    public void setStartTime(LocalDateTime startTime) { this.startTime = startTime; }
    public LocalDateTime getExpectedEndTime() { return expectedEndTime; }
    public void setExpectedEndTime(LocalDateTime expectedEndTime) { this.expectedEndTime = expectedEndTime; }
    public LocalDateTime getActualReturnTime() { return actualReturnTime; }
    public void setActualReturnTime(LocalDateTime actualReturnTime) { this.actualReturnTime = actualReturnTime; }
}
