//package com.example.carrentalsystem.model;
//
//import lombok.Data;
//import org.springframework.data.annotation.Id;
//import org.springframework.data.mongodb.core.mapping.Document;
//
//@Data
//@Document(collection = "cars")
//public class Car {
//    @Id
//    private String id;
//    private String brand;
//    private String model;
//    private Integer productionYear;
//    private Double pricePerDay;
//    private Boolean available = true;
//
//    public Car() {}
//
//    public Car(String brand, String model, Integer productionYear, Double pricePerDay) {
//        this.brand = brand;
//        this.model = model;
//        this.productionYear = productionYear;
//        this.pricePerDay = pricePerDay;
//        this.available = true;
//    }
//}
package com.example.carrentalsystem.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@Document(collection = "cars")
public class Car {
    @Id
    private String id;
    private String brand;
    private String model;
    private Integer productionYear;
    private Double pricePerDay;
    private Boolean available = true;
    private String image; // Добавьте это поле
    private String description;
    private String fuelType;
    private String transmission;
    private Integer seats;

    public Car() {}

    public Car(String brand, String model, Integer productionYear, Double pricePerDay) {
        this.brand = brand;
        this.model = model;
        this.productionYear = productionYear;
        this.pricePerDay = pricePerDay;
        this.available = true;
    }

    // Конструктор со всеми полями
    public Car(String brand, String model, Integer productionYear, Double pricePerDay,
               Boolean available, String image, String description, String fuelType,
               String transmission, Integer seats) {
        this.brand = brand;
        this.model = model;
        this.productionYear = productionYear;
        this.pricePerDay = pricePerDay;
        this.available = available;
        this.image = image;
        this.description = description;
        this.fuelType = fuelType;
        this.transmission = transmission;
        this.seats = seats;
    }
}