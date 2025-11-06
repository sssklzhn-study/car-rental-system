package com.example.carrentalsystem.repository;

import com.example.carrentalsystem.model.Rental;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import java.util.List;

public interface RentalRepository extends MongoRepository<Rental, String> {

    List<Rental> findByCarId(String carId);

    List<Rental> findByCustomerId(String customerId);

    List<Rental> findByStatus(String status);

    // Добавьте этот метод
    @Query("{ 'carId': ?0, 'status': ?1 }")
    List<Rental> findByCarIdAndStatus(String carId, String status);

    List<Rental> findByCustomerIdAndStatus(String customerId, String status);

    Boolean existsByCarIdAndStatus(String carId, String status);
}