package com.example.carrentalsystem.controller;

import com.example.carrentalsystem.model.Rental;
import com.example.carrentalsystem.service.RentalService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/rentals")
public class RentalController {

    @Autowired
    private RentalService rentalService;

    @GetMapping
    public List<Rental> getAllRentals() {
        return rentalService.getAllRentals();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Rental> getRentalById(@PathVariable String id) {
        Optional<Rental> rental = rentalService.getRentalById(id);
        return rental.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<?> createRental(@RequestBody Rental rental) {
        try {
            Rental createdRental = rentalService.createRental(rental);
            return ResponseEntity.ok(createdRental);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PutMapping("/{id}/complete")
    public ResponseEntity<Rental> completeRental(@PathVariable String id) {
        try {
            Rental completedRental = rentalService.completeRental(id);
            return ResponseEntity.ok(completedRental);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @PutMapping("/{id}/cancel")
    public ResponseEntity<Void> cancelRental(@PathVariable String id) {
        try {
            rentalService.cancelRental(id);
            return ResponseEntity.ok().build();
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @PutMapping("/{id}/extend")
    public ResponseEntity<?> extendRental(
            @PathVariable String id,
            @RequestBody @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate newEndDate) {
        try {
            Rental extendedRental = rentalService.extendRental(id, newEndDate);
            return ResponseEntity.ok(extendedRental);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/car/{carId}")
    public List<Rental> getRentalsByCarId(@PathVariable String carId) {
        return rentalService.getRentalsByCarId(carId);
    }

    @GetMapping("/customer/{customerId}")
    public List<Rental> getRentalsByCustomerId(@PathVariable String customerId) {
        return rentalService.getRentalsByCustomerId(customerId);
    }

    @GetMapping("/active")
    public List<Rental> getActiveRentals() {
        return rentalService.getActiveRentals();
    }

    @GetMapping("/status/{status}")
    public List<Rental> getRentalsByStatus(@PathVariable String status) {
        return rentalService.getRentalsByStatus(status);
    }
}