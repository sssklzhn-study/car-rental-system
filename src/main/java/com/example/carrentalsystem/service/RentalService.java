package com.example.carrentalsystem.service;

import com.example.carrentalsystem.model.Car;
import com.example.carrentalsystem.model.Customer;
import com.example.carrentalsystem.model.Rental;
import com.example.carrentalsystem.repository.RentalRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Optional;

@Service
public class RentalService {

    @Autowired
    private RentalRepository rentalRepository;

    @Autowired
    private CarService carService;

    @Autowired
    private CustomerService customerService;

    public List<Rental> getAllRentals() {
        return rentalRepository.findAll();
    }

    public Optional<Rental> getRentalById(String id) {
        return rentalRepository.findById(id);
    }

    public Rental createRental(Rental rental) {
        // Validate dates
        if (rental.getStartDate().isBefore(LocalDate.now())) {
            throw new RuntimeException("Start date cannot be in the past");
        }

        if (!rental.getEndDate().isAfter(rental.getStartDate())) {
            throw new RuntimeException("End date must be after start date");
        }

        // Check if car exists and is available
        Car car = carService.getCarById(rental.getCarId())
                .orElseThrow(() -> new RuntimeException("Car not found with id: " + rental.getCarId()));

        if (!car.getAvailable()) {
            throw new RuntimeException("Car is not available for rental");
        }

        // Check if customer exists
        Customer customer = customerService.getCustomerById(rental.getCustomerId())
                .orElseThrow(() -> new RuntimeException("Customer not found with id: " + rental.getCustomerId()));

        // Check if car is already rented for the same period
        List<Rental> existingRentals = rentalRepository.findByCarIdAndStatus(rental.getCarId(), "ACTIVE");
        for (Rental existing : existingRentals) {
            if (datesOverlap(rental.getStartDate(), rental.getEndDate(),
                    existing.getStartDate(), existing.getEndDate())) {
                throw new RuntimeException("Car is already rented for the selected period");
            }
        }

        // Calculate total price
        long days = ChronoUnit.DAYS.between(rental.getStartDate(), rental.getEndDate());
        double totalPrice = days * car.getPricePerDay();
        rental.setTotalPrice(totalPrice);
        rental.setStatus("ACTIVE");

        // Mark car as unavailable
        car.setAvailable(false);
        carService.updateCar(car.getId(), car);

        return rentalRepository.save(rental);
    }

    public Rental completeRental(String id) {
        Rental rental = rentalRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Rental not found with id: " + id));

        if (!"ACTIVE".equals(rental.getStatus())) {
            throw new RuntimeException("Rental is not active");
        }

        rental.setStatus("COMPLETED");

        // Mark car as available
        Car car = carService.getCarById(rental.getCarId())
                .orElseThrow(() -> new RuntimeException("Car not found"));
        car.setAvailable(true);
        carService.updateCar(car.getId(), car);

        return rentalRepository.save(rental);
    }

    public void cancelRental(String id) {
        Rental rental = rentalRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Rental not found with id: " + id));

        rental.setStatus("CANCELLED");

        // Mark car as available if rental was active
        if ("ACTIVE".equals(rental.getStatus())) {
            Car car = carService.getCarById(rental.getCarId())
                    .orElseThrow(() -> new RuntimeException("Car not found"));
            car.setAvailable(true);
            carService.updateCar(car.getId(), car);
        }

        rentalRepository.save(rental);
    }

    public List<Rental> getRentalsByCarId(String carId) {
        return rentalRepository.findByCarId(carId);
    }

    public List<Rental> getRentalsByCustomerId(String customerId) {
        return rentalRepository.findByCustomerId(customerId);
    }

    public List<Rental> getActiveRentals() {
        return rentalRepository.findByStatus("ACTIVE");
    }

    public List<Rental> getRentalsByStatus(String status) {
        return rentalRepository.findByStatus(status);
    }

    private boolean datesOverlap(LocalDate start1, LocalDate end1, LocalDate start2, LocalDate end2) {
        return start1.isBefore(end2) && start2.isBefore(end1);
    }

    public Rental extendRental(String id, LocalDate newEndDate) {
        Rental rental = rentalRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Rental not found with id: " + id));

        if (!"ACTIVE".equals(rental.getStatus())) {
            throw new RuntimeException("Only active rentals can be extended");
        }

        if (!newEndDate.isAfter(rental.getEndDate())) {
            throw new RuntimeException("New end date must be after current end date");
        }

        Car car = carService.getCarById(rental.getCarId())
                .orElseThrow(() -> new RuntimeException("Car not found"));

        // Calculate additional days and price
        long additionalDays = ChronoUnit.DAYS.between(rental.getEndDate(), newEndDate);
        double additionalPrice = additionalDays * car.getPricePerDay();

        rental.setEndDate(newEndDate);
        rental.setTotalPrice(rental.getTotalPrice() + additionalPrice);

        return rentalRepository.save(rental);
    }
}