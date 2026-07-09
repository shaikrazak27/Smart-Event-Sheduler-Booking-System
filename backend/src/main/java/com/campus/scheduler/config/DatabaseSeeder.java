package com.campus.scheduler.config;

import com.campus.scheduler.model.Venue;
import com.campus.scheduler.repository.VenueRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.List;

@Component
public class DatabaseSeeder implements CommandLineRunner {

    @Autowired
    private VenueRepository venueRepository;

    @Override
    public void run(String... args) throws Exception {
        if (venueRepository.count() == 0) {
            Venue auditorium = new Venue(
                    null,
                    "Auditorium A",
                    300,
                    Arrays.asList("Projector", "Surround Sound", "Stage", "Wireless Mics", "AC")
            );

            Venue seminarRoom = new Venue(
                    null,
                    "Seminar Room 102",
                    40,
                    Arrays.asList("Projector", "Whiteboard", "AC", "High-speed Wi-Fi")
            );

            Venue innovationLab = new Venue(
                    null,
                    "Innovation Lab",
                    25,
                    Arrays.asList("Developer Workstations", "Smart Board", "3D Printer", "AC", "Ethernet Ports")
            );

            venueRepository.saveAll(List.of(auditorium, seminarRoom, innovationLab));
            System.out.println("Local MongoDB seeded successfully with 3 default venues.");
        } else {
            System.out.println("Database already has venue records; seeding skipped.");
        }
    }
}
