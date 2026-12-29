package com.velodrift.model;

import jakarta.persistence.*;
import java.math.BigDecimal;

@Entity
@Table(name = "bikes")
public class Bike {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 120)
    private String name;

    @Column(nullable = false, length = 80)
    private String brand;

    @Column(nullable = false, length = 30)
    private String category; // SPORT, CRUISER, NAKED, ADVENTURE, TOURING

    @Column(name = "hourly_rate", nullable = false, precision = 8, scale = 2)
    private BigDecimal hourlyRate;

    @Column(name = "daily_rate", nullable = false, precision = 8, scale = 2)
    private BigDecimal dailyRate;

    @Column(name = "engine_cc", nullable = false)
    private int engineCc;

    @Column(nullable = false)
    private int horsepower;

    @Column(nullable = false, length = 30)
    private String gearbox = "6-Speed Manual";

    @Column(name = "top_speed_kmh", nullable = false)
    private int topSpeedKmh;

    @Column(name = "mileage_kmpl", nullable = false)
    private int mileageKmpl;

    @Column(name = "weight_kg", nullable = false)
    private double weightKg;

    @Column(nullable = false, length = 20)
    private String status = "AVAILABLE";

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "station_id", nullable = false)
    private Station station;

    @Column(name = "image_url", nullable = false, length = 255)
    private String imageUrl = "/images/moto-sport.png";

    @Column(name = "accent_color", nullable = false, length = 20)
    private String accentColor = "#DC2626";

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false)
    private double rating = 4.9;

    @Column(name = "total_rides", nullable = false)
    private int totalRides = 0;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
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
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public Station getStation() { return station; }
    public void setStation(Station station) { this.station = station; }
    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
    public String getAccentColor() { return accentColor; }
    public void setAccentColor(String accentColor) { this.accentColor = accentColor; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public double getRating() { return rating; }
    public void setRating(double rating) { this.rating = rating; }
    public int getTotalRides() { return totalRides; }
    public void setTotalRides(int totalRides) { this.totalRides = totalRides; }
}
