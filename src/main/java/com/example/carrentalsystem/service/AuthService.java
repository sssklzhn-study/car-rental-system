//package com.example.carrentalsystem.service;
//
//import com.example.carrentalsystem.model.Customer;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.stereotype.Service;
//import java.util.HashMap;
//import java.util.Map;
//import java.util.Optional;
//
//@Service
//public class AuthService {
//
//    @Autowired
//    private CustomerService customerService;
//
//    public Map<String, Object> authenticate(String email, String password) {
//        Map<String, Object> response = new HashMap<>();
//
//        // Demo admin authentication
//        if ("admin@carrental.com".equals(email) && "admin123".equals(password)) {
//            response.put("success", true);
//            response.put("user", createAdminUser());
//            return response;
//        }
//
//        // Customer authentication by email (in real app, use proper password authentication)
//        Optional<Customer> customer = customerService.getCustomerByEmail(email);
//        if (customer.isPresent()) {
//            response.put("success", true);
//            response.put("user", createCustomerUser(customer.get()));
//            return response;
//        }
//
//        response.put("success", false);
//        response.put("message", "Invalid credentials");
//        return response;
//    }
//
//    private Map<String, Object> createAdminUser() {
//        Map<String, Object> admin = new HashMap<>();
//        admin.put("id", "admin");
//        admin.put("email", "admin@carrental.com");
//        admin.put("name", "Administrator");
//        admin.put("role", "admin");
//        return admin;
//    }
//
//    private Map<String, Object> createCustomerUser(Customer customer) {
//        Map<String, Object> user = new HashMap<>();
//        user.put("id", customer.getId());
//        user.put("email", customer.getEmail());
//        user.put("name", customer.getName());
//        user.put("role", "customer");
//        return user;
//    }
//}
package com.example.carrentalsystem.service;

import com.example.carrentalsystem.model.Customer;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@Service
public class AuthService {

    @Autowired
    private CustomerService customerService;

    public Map<String, Object> authenticate(String email, String password) {
        Map<String, Object> response = new HashMap<>();

        // Demo admin authentication
        if ("admin@carrental.com".equals(email) && "admin123".equals(password)) {
            response.put("success", true);
            response.put("user", createAdminUser());
            return response;
        }

        // Customer authentication with password check
        Optional<Customer> customer = customerService.getCustomerByEmail(email);
        if (customer.isPresent()) {
            Customer cust = customer.get();
            // Проверяем пароль (в реальном приложении используйте хэширование!)
            if (password.equals(cust.getPassword())) {
                response.put("success", true);
                response.put("user", createCustomerUser(cust));
            } else {
                response.put("success", false);
                response.put("message", "Қате құпия сөз");
            }
            return response;
        }

        response.put("success", false);
        response.put("message", "Бұл email тіркелмеген");
        return response;
    }

    private Map<String, Object> createAdminUser() {
        Map<String, Object> admin = new HashMap<>();
        admin.put("id", "admin");
        admin.put("email", "admin@carrental.com");
        admin.put("name", "Administrator");
        admin.put("role", "admin");
        return admin;
    }

    private Map<String, Object> createCustomerUser(Customer customer) {
        Map<String, Object> user = new HashMap<>();
        user.put("id", customer.getId());
        user.put("email", customer.getEmail());
        user.put("name", customer.getName());
        user.put("role", "customer");
        return user;
    }
}