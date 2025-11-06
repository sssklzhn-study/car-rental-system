package com.example.carrentalsystem.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDate;

@Data
@Document(collection = "rentals")
public class Rental {
    @Id
    private String id;
    private String carId;
    private String customerId;
    private LocalDate startDate;
    private LocalDate endDate;
    private Double totalPrice;
    private String status = "ACTIVE";

    public Rental() {}

    public Rental(String carId, String customerId, LocalDate startDate, LocalDate endDate) {
        this.carId = carId;
        this.customerId = customerId;
        this.startDate = startDate;
        this.endDate = endDate;
        this.status = "ACTIVE";
    }
}