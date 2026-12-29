package com.velodrift.dto;

import java.math.BigDecimal;

public class CreateBikeRequest {
    private String name;
    private String brand;
    private String category;
    private BigDecimal hourlyRate;
    private BigDecimal dailyRate;
    private int engineCc;
    private int horsepower;
    private String gearbox;
    private int topSpeedKmh;
    private int mileageKmpl;
    private double weightKg;
    private Long stationId;
    private String imageUrl;
    private String accentColor;
    private String description;

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getBrand() { return brand; }
    public void setBrand(String brand) { this.brand = brand; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public BigDecimal getHourlyRate() { return hourlyRate; }
    public void setHourlyRate(BigDecimal hourlyRate) { this.hourlyRate = hourlyRate; }
    public BigDecimal getDailyRate() { return dailyRate; }
    public void setDailyRate(BigDecimal dailyRate) { this.dailyRate = dailyRate; }
    public int getEngineCc() { return engineCc; }
    public void setEngineCc(int engineCc) { this.engineCc = engineCc; }
    public int getHorsepower() { return horsepower; }
    public void setHorsepower(int horsepower) { this.horsepower = horsepower; }
    public String getGearbox() { return gearbox; }
    public void setGearbox(String gearbox) { this.gearbox = gearbox; }
    public int getTopSpeedKmh() { return topSpeedKmh; }
    public void setTopSpeedKmh(int topSpeedKmh) { this.topSpeedKmh = topSpeedKmh; }
    public int getMileageKmpl() { return mileageKmpl; }
    public void setMileageKmpl(int mileageKmpl) { this.mileageKmpl = mileageKmpl; }
    public double getWeightKg() { return weightKg; }
    public void setWeightKg(double weightKg) { this.weightKg = weightKg; }
    public Long getStationId() { return stationId; }
    public void setStationId(Long stationId) { this.stationId = stationId; }
    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
    public String getAccentColor() { return accentColor; }
    public void setAccentColor(String accentColor) { this.accentColor = accentColor; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
}
