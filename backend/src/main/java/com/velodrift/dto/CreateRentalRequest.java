package com.velodrift.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class CreateRentalRequest {
    @NotNull
    private Long bikeId;

    @NotNull
    private Long pickupStationId;

    @NotBlank
    private String riderName;

    @NotBlank
    @Email
    private String riderEmail;

    @NotBlank
    private String riderPhone;

    private String licenseNumber = "MC-VERIFIED";
    private String licenseDocName;
    private String idDocName;

    @NotBlank
    private String pricingMode; // HOURLY or DAILY

    @Min(1)
    private int durationUnits;

    private boolean helmetAddon;
    private boolean insuranceAddon;

    public Long getBikeId() { return bikeId; }
    public void setBikeId(Long bikeId) { this.bikeId = bikeId; }
    public Long getPickupStationId() { return pickupStationId; }
    public void setPickupStationId(Long pickupStationId) { this.pickupStationId = pickupStationId; }
    public String getRiderName() { return riderName; }
    public void setRiderName(String riderName) { this.riderName = riderName; }
    public String getRiderEmail() { return riderEmail; }
    public void setRiderEmail(String riderEmail) { this.riderEmail = riderEmail; }
    public String getRiderPhone() { return riderPhone; }
    public void setRiderPhone(String riderPhone) { this.riderPhone = riderPhone; }
    public String getLicenseNumber() { return licenseNumber; }
    public void setLicenseNumber(String licenseNumber) { this.licenseNumber = licenseNumber; }
    public String getLicenseDocName() { return licenseDocName; }
    public void setLicenseDocName(String licenseDocName) { this.licenseDocName = licenseDocName; }
    public String getIdDocName() { return idDocName; }
    public void setIdDocName(String idDocName) { this.idDocName = idDocName; }
    public String getPricingMode() { return pricingMode; }
    public void setPricingMode(String pricingMode) { this.pricingMode = pricingMode; }
    public int getDurationUnits() { return durationUnits; }
    public void setDurationUnits(int durationUnits) { this.durationUnits = durationUnits; }
    public boolean isHelmetAddon() { return helmetAddon; }
    public void setHelmetAddon(boolean helmetAddon) { this.helmetAddon = helmetAddon; }
    public boolean isInsuranceAddon() { return insuranceAddon; }
    public void setInsuranceAddon(boolean insuranceAddon) { this.insuranceAddon = insuranceAddon; }
}
