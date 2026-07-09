package com.campus.scheduler.repository;

import com.campus.scheduler.model.Booking;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;

import java.time.LocalDateTime;
import java.util.List;

public interface BookingRepository extends MongoRepository<Booking, String> {
    
    // Find bookings at the same venue that overlap with the new booking times.
    // Query condition: (existingStartTime < newEndTime) AND (existingEndTime > newStartTime)
    @Query("{ 'venueId': ?0, 'startTime': { '$lt': ?2 }, 'endTime': { '$gt': ?1 } }")
    List<Booking> findConflictingBookings(String venueId, LocalDateTime startTime, LocalDateTime endTime);

    // Find conflicting bookings excluding the current booking ID (for updates)
    @Query("{ 'venueId': ?0, 'id': { '$ne': ?3 }, 'startTime': { '$lt': ?2 }, 'endTime': { '$gt': ?1 } }")
    List<Booking> findConflictingBookingsExcludeSelf(String venueId, LocalDateTime startTime, LocalDateTime endTime, String bookingId);
    
    List<Booking> findByOrganizerId(String organizerId);
    
    List<Booking> findByVenueId(String venueId);
}
