package com.velodrift.model;

import jakarta.persistence.*;

@Entity
@Table(name = "stations")
public class Station {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 20)
    private String code;

    @Column(nullable = false, length = 120)
    private String name;

    @Column(nullable = false, length = 255)
    private String address;

    @Column(nullable = false, length = 80)
    private String district;

    @Column(name = "map_x", nullable = false)
    private double mapX;

    @Column(name = "map_y", nullable = false)
    private double mapY;

    @Column(name = "total_docks", nullable = false)
    private int totalDocks;

    @Column(name = "available_docks", nullable = false)
    private int availableDocks;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }
    public String getDistrict() { return district; }
    public void setDistrict(String district) { this.district = district; }
    public double getMapX() { return mapX; }
    public void setMapX(double mapX) { this.mapX = mapX; }
    public double getMapY() { return mapY; }
    public void setMapY(double mapY) { this.mapY = mapY; }
    public int getTotalDocks() { return totalDocks; }
    public void setTotalDocks(int totalDocks) { this.totalDocks = totalDocks; }
    public int getAvailableDocks() { return availableDocks; }
    public void setAvailableDocks(int availableDocks) { this.availableDocks = availableDocks; }
}
