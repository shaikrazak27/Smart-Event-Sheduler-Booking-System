package com.campus.scheduler.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;
import java.util.List;

@Document(collection = "bookings")
public class Booking {
    @Id
    private String id;

    private String title;

    private String organizerId;

    private String venueId;

    private LocalDateTime startTime;

    private LocalDateTime endTime;

    private List<String> attendeeIds;

    // Constructors
    public Booking() {
    }

    public Booking(String id, String title, String organizerId, String venueId, LocalDateTime startTime, LocalDateTime endTime, List<String> attendeeIds) {
        this.id = id;
        this.title = title;
        this.organizerId = organizerId;
        this.venueId = venueId;
        this.startTime = startTime;
        this.endTime = endTime;
        this.attendeeIds = attendeeIds;
    }

    // Getters and Setters
    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getOrganizerId() {
        return organizerId;
    }

    public void setOrganizerId(String organizerId) {
        this.organizerId = organizerId;
    }

    public String getVenueId() {
        return venueId;
    }

    public void setVenueId(String venueId) {
        this.venueId = venueId;
    }

    public LocalDateTime getStartTime() {
        return startTime;
    }

    public void setStartTime(LocalDateTime startTime) {
        this.startTime = startTime;
    }

    public LocalDateTime getEndTime() {
        return endTime;
    }

    public void setEndTime(LocalDateTime endTime) {
        this.endTime = endTime;
    }

    public List<String> getAttendeeIds() {
        return attendeeIds;
    }

    public void setAttendeeIds(List<String> attendeeIds) {
        this.attendeeIds = attendeeIds;
    }
}
