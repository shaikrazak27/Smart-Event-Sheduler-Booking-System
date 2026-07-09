package com.campus.scheduler.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.List;

@Document(collection = "venues")
public class Venue {
    @Id
    private String id;

    private String name;

    private int capacity;

    private List<String> amenities;

    // Constructors
    public Venue() {
    }

    public Venue(String id, String name, int capacity, List<String> amenities) {
        this.id = id;
        this.name = name;
        this.capacity = capacity;
        this.amenities = amenities;
    }

    // Getters and Setters
    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public int getCapacity() {
        return capacity;
    }

    public void setCapacity(int capacity) {
        this.capacity = capacity;
    }

    public List<String> getAmenities() {
        return amenities;
    }

    public void setAmenities(List<String> amenities) {
        this.amenities = amenities;
    }
}
