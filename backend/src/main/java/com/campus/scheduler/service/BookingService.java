package com.campus.scheduler.service;

import com.campus.scheduler.exception.VenueConflictException;
import com.campus.scheduler.model.Booking;
import com.campus.scheduler.repository.BookingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    public Optional<Booking> getBookingById(String id) {
        return bookingRepository.findById(id);
    }

    public List<Booking> getBookingsByOrganizer(String organizerId) {
        return bookingRepository.findByOrganizerId(organizerId);
    }

    public List<Booking> getBookingsByVenue(String venueId) {
        return bookingRepository.findByVenueId(venueId);
    }

    public Booking saveBooking(Booking booking) {
        if (booking.getStartTime() == null || booking.getEndTime() == null) {
            throw new IllegalArgumentException("Start time and end time cannot be null");
        }
        if (booking.getStartTime().isAfter(booking.getEndTime()) || booking.getStartTime().isEqual(booking.getEndTime())) {
            throw new IllegalArgumentException("Start time must be before end time");
        }

        // Verify that the start time is not in the past
        // (Optional, but good practice. For now, let's keep it simple or allow past bookings for testing)

        List<Booking> conflicts;
        if (booking.getId() == null || booking.getId().trim().isEmpty()) {
            // New booking conflict check
            conflicts = bookingRepository.findConflictingBookings(
                    booking.getVenueId(),
                    booking.getStartTime(),
                    booking.getEndTime()
            );
        } else {
            // Updated booking conflict check (exclude itself)
            conflicts = bookingRepository.findConflictingBookingsExcludeSelf(
                    booking.getVenueId(),
                    booking.getStartTime(),
                    booking.getEndTime(),
                    booking.getId()
            );
        }

        if (!conflicts.isEmpty()) {
            throw new VenueConflictException("Double Booking Conflict: The selected venue is already booked during this time range.");
        }

        return bookingRepository.save(booking);
    }

    public void deleteBooking(String id) {
        bookingRepository.deleteById(id);
    }
}
