package com.campus.scheduler.controller;

import com.campus.scheduler.model.Booking;
import com.campus.scheduler.model.User;
import com.campus.scheduler.service.BookingService;
import com.campus.scheduler.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {

    @Autowired
    private BookingService bookingService;

    @Autowired
    private UserService userService;

    @GetMapping
    @PreAuthorize("hasRole('ORGANIZER') or hasRole('ATTENDEE')")
    public List<Booking> getAllBookings() {
        return bookingService.getAllBookings();
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ORGANIZER') or hasRole('ATTENDEE')")
    public ResponseEntity<Booking> getBookingById(@PathVariable String id) {
        return bookingService.getBookingById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    @PreAuthorize("hasRole('ORGANIZER')")
    public ResponseEntity<?> createBooking(@RequestBody Booking booking, Authentication authentication) {
        // Resolve organizer ID from current user context
        Optional<User> userOpt = userService.findByEmail(authentication.getName());
        if (userOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Organizer context not found.");
        }
        booking.setOrganizerId(userOpt.get().getId());
        
        if (booking.getAttendeeIds() == null) {
            booking.setAttendeeIds(new ArrayList<>());
        }

        try {
            Booking savedBooking = bookingService.saveBooking(booking);
            return ResponseEntity.status(HttpStatus.CREATED).body(savedBooking);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ORGANIZER')")
    public ResponseEntity<?> updateBooking(@PathVariable String id, @RequestBody Booking bookingDetails, Authentication authentication) {
        Optional<Booking> bookingOpt = bookingService.getBookingById(id);
        if (bookingOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        Optional<User> userOpt = userService.findByEmail(authentication.getName());
        if (userOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("User context not found.");
        }

        Booking booking = bookingOpt.get();
        
        // Ensure organizer is only modifying their own bookings
        if (!booking.getOrganizerId().equals(userOpt.get().getId())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body("You can only modify your own bookings.");
        }

        booking.setTitle(bookingDetails.getTitle());
        booking.setVenueId(bookingDetails.getVenueId());
        booking.setStartTime(bookingDetails.getStartTime());
        booking.setEndTime(bookingDetails.getEndTime());
        
        try {
            Booking updatedBooking = bookingService.saveBooking(booking);
            return ResponseEntity.ok(updatedBooking);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ORGANIZER')")
    public ResponseEntity<?> deleteBooking(@PathVariable String id, Authentication authentication) {
        Optional<Booking> bookingOpt = bookingService.getBookingById(id);
        if (bookingOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        Optional<User> userOpt = userService.findByEmail(authentication.getName());
        if (userOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("User context not found.");
        }

        Booking booking = bookingOpt.get();
        if (!booking.getOrganizerId().equals(userOpt.get().getId())) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body("You can only delete your own bookings.");
        }

        bookingService.deleteBooking(id);
        return ResponseEntity.ok("Booking deleted successfully.");
    }

    @PostMapping("/{id}/join")
    @PreAuthorize("hasRole('ATTENDEE') or hasRole('ORGANIZER')")
    public ResponseEntity<?> joinBooking(@PathVariable String id, Authentication authentication) {
        Optional<Booking> bookingOpt = bookingService.getBookingById(id);
        if (bookingOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        Optional<User> userOpt = userService.findByEmail(authentication.getName());
        if (userOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("User context not found.");
        }

        Booking booking = bookingOpt.get();
        String userId = userOpt.get().getId();

        if (booking.getAttendeeIds() == null) {
            booking.setAttendeeIds(new ArrayList<>());
        }

        if (booking.getAttendeeIds().contains(userId)) {
            return ResponseEntity.badRequest().body("You are already registered as an attendee for this event.");
        }

        booking.getAttendeeIds().add(userId);
        bookingService.saveBooking(booking); // overlap check should pass since dates are unchanged

        return ResponseEntity.ok(booking);
    }

    @PostMapping("/{id}/leave")
    @PreAuthorize("hasRole('ATTENDEE') or hasRole('ORGANIZER')")
    public ResponseEntity<?> leaveBooking(@PathVariable String id, Authentication authentication) {
        Optional<Booking> bookingOpt = bookingService.getBookingById(id);
        if (bookingOpt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        Optional<User> userOpt = userService.findByEmail(authentication.getName());
        if (userOpt.isEmpty()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("User context not found.");
        }

        Booking booking = bookingOpt.get();
        String userId = userOpt.get().getId();

        if (booking.getAttendeeIds() == null || !booking.getAttendeeIds().contains(userId)) {
            return ResponseEntity.badRequest().body("You are not registered as an attendee for this event.");
        }

        booking.getAttendeeIds().remove(userId);
        bookingService.saveBooking(booking);

        return ResponseEntity.ok(booking);
    }
}
