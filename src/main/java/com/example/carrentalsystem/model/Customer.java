//package com.example.carrentalsystem.model;
//
//import lombok.Data;
//import org.springframework.data.annotation.Id;
//import org.springframework.data.mongodb.core.mapping.Document;
//
//@Data
//@Document(collection = "customers")
//public class Customer {
//    @Id
//    private String id;
//    private String name;
//    private String email;
//    private String phone;
//
//    public Customer() {}
//
//    public Customer(String name, String email, String phone) {
//        this.name = name;
//        this.email = email;
//        this.phone = phone;
//    }
//}

package com.example.carrentalsystem.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Data
@Document(collection = "customers")
public class Customer {
    @Id
    private String id;
    private String name;
    private String email;
    private String phone;
    private String password; // ДОБАВИТЬ ЭТО ПОЛЕ

    public Customer() {}

    public Customer(String name, String email, String phone, String password) {
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.password = password;
    }
}