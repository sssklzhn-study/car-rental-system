package com.example.carrentalsystem.repository;

import com.example.carrentalsystem.model.Car;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.data.mongodb.repository.Query;
import java.util.List;

public interface CarRepository extends MongoRepository<Car, String> {

    List<Car> findByAvailableTrue();

    @Query("{ 'brand': { $regex: ?0, $options: 'i' } }")
    List<Car> findByBrandContainingIgnoreCase(String brand);

    List<Car> findByBrand(String brand);

    List<Car> findByProductionYearAfter(Integer year);
}