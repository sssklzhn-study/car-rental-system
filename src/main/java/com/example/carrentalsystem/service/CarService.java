//package com.example.carrentalsystem.service;
//
//import com.example.carrentalsystem.model.Car;
//import com.example.carrentalsystem.repository.CarRepository;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.stereotype.Service;
//import java.util.List;
//import java.util.Optional;
//
//@Service
//public class CarService {
//
//    @Autowired
//    private CarRepository carRepository;
//
//    public List<Car> getAllCars() {
//        return carRepository.findAll();
//    }
//
//    public List<Car> getAvailableCars() {
//        return carRepository.findByAvailableTrue();
//    }
//
//    public Optional<Car> getCarById(String id) {
//        return carRepository.findById(id);
//    }
//
//    public Car addCar(Car car) {
//        return carRepository.save(car);
//    }
//
//    public Car updateCar(String id, Car carDetails) {
//        Car car = carRepository.findById(id)
//                .orElseThrow(() -> new RuntimeException("Car not found with id: " + id));
//
//        car.setBrand(carDetails.getBrand());
//        car.setModel(carDetails.getModel());
//        car.setProductionYear(carDetails.getProductionYear());
//        car.setPricePerDay(carDetails.getPricePerDay());
//        car.setAvailable(carDetails.getAvailable());
//
//        return carRepository.save(car);
//    }
//
//    public void deleteCar(String id) {
//        if (!carRepository.existsById(id)) {
//            throw new RuntimeException("Car not found with id: " + id);
//        }
//        carRepository.deleteById(id);
//    }
//
//    public List<Car> searchCarsByBrand(String brand) {
//        return carRepository.findByBrandContainingIgnoreCase(brand);
//    }
//
//    public Car updateCarAvailability(String id, Boolean available) {
//        Car car = carRepository.findById(id)
//                .orElseThrow(() -> new RuntimeException("Car not found with id: " + id));
//        car.setAvailable(available);
//        return carRepository.save(car);
//    }
//}
package com.example.carrentalsystem.service;

import com.example.carrentalsystem.model.Car;
import com.example.carrentalsystem.repository.CarRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class CarService {

    @Autowired
    private CarRepository carRepository;

    public List<Car> getAllCars() {
        return carRepository.findAll();
    }

    public List<Car> getAvailableCars() {
        return carRepository.findByAvailableTrue();
    }

    public Optional<Car> getCarById(String id) {
        return carRepository.findById(id);
    }

    public Car addCar(Car car) {
        // Устанавливаем значения по умолчанию для новых полей
        if (car.getAvailable() == null) {
            car.setAvailable(true);
        }
        if (car.getSeats() == null) {
            car.setSeats(5);
        }
        if (car.getFuelType() == null) {
            car.setFuelType("petrol");
        }
        if (car.getTransmission() == null) {
            car.setTransmission("automatic");
        }
        return carRepository.save(car);
    }

    public Car updateCar(String id, Car carDetails) {
        Car car = carRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Car not found with id: " + id));

        // Обновляем ВСЕ поля
        car.setBrand(carDetails.getBrand());
        car.setModel(carDetails.getModel());
        car.setProductionYear(carDetails.getProductionYear());
        car.setPricePerDay(carDetails.getPricePerDay());
        car.setAvailable(carDetails.getAvailable());

        // ДОБАВЬТЕ ЭТИ СТРОКИ для обновления новых полей:
        car.setImage(carDetails.getImage());
        car.setDescription(carDetails.getDescription());
        car.setFuelType(carDetails.getFuelType());
        car.setTransmission(carDetails.getTransmission());
        car.setSeats(carDetails.getSeats());

        return carRepository.save(car);
    }

    public void deleteCar(String id) {
        if (!carRepository.existsById(id)) {
            throw new RuntimeException("Car not found with id: " + id);
        }
        carRepository.deleteById(id);
    }

    public List<Car> searchCarsByBrand(String brand) {
        return carRepository.findByBrandContainingIgnoreCase(brand);
    }

    public Car updateCarAvailability(String id, Boolean available) {
        Car car = carRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Car not found with id: " + id));
        car.setAvailable(available);
        return carRepository.save(car);
    }
}