package com.example.carrentalsystem.repository;

import com.example.carrentalsystem.model.Customer;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;
import java.util.Optional;

public interface CustomerRepository extends MongoRepository<Customer, String> {

    Optional<Customer> findByEmail(String email);

    Boolean existsByEmail(String email);

    List<Customer> findByNameContainingIgnoreCase(String name); // Осы жолды қосыңыз
}