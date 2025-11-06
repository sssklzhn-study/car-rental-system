//package com.example.carrentalsystem.controller;
//
//import com.example.carrentalsystem.model.AuthRequest;
//import com.example.carrentalsystem.service.AuthService;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.http.ResponseEntity;
//import org.springframework.web.bind.annotation.*;
//import java.util.Map;
//
//@CrossOrigin(origins = "http://localhost:3000")
//@RestController
//@RequestMapping("/api/auth")
//public class AuthController {
//
//    @Autowired
//    private AuthService authService;
//
//    @PostMapping("/login")
//    public ResponseEntity<?> login(@RequestBody AuthRequest authRequest) {
//        try {
//            Map<String, Object> result = authService.authenticate(
//                    authRequest.getEmail(),
//                    authRequest.getPassword()
//            );
//
//            if (Boolean.TRUE.equals(result.get("success"))) {
//                return ResponseEntity.ok(result);
//            } else {
//                return ResponseEntity.badRequest().body(result);
//            }
//        } catch (Exception e) {
//            return ResponseEntity.badRequest().body(
//                    Map.of("success", false, "message", "Authentication failed: " + e.getMessage())
//            );
//        }
//    }
//
//    @PostMapping("/validate")
//    public ResponseEntity<?> validateToken() {
//        // In a real app, this would validate JWT token
//        return ResponseEntity.ok(Map.of("valid", true));
//    }
//}

package com.example.carrentalsystem.controller;

import com.example.carrentalsystem.model.AuthRequest;
import com.example.carrentalsystem.service.AuthService;
import com.example.carrentalsystem.service.PasswordResetService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    @Autowired
    private PasswordResetService passwordResetService;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody AuthRequest authRequest) {
        try {
            Map<String, Object> result = authService.authenticate(
                    authRequest.getEmail(),
                    authRequest.getPassword()
            );

            if (Boolean.TRUE.equals(result.get("success"))) {
                return ResponseEntity.ok(result);
            } else {
                return ResponseEntity.badRequest().body(result);
            }
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(
                    Map.of("success", false, "message", "Authentication failed: " + e.getMessage())
            );
        }
    }

    @PostMapping("/validate")
    public ResponseEntity<?> validateToken() {
        return ResponseEntity.ok(Map.of("valid", true));
    }

    // НОВЫЕ ENDPOINTS ДЛЯ ВОССТАНОВЛЕНИЯ ПАРОЛЯ

    @PostMapping("/forgot-password")
    public ResponseEntity<?> forgotPassword(@RequestBody Map<String, String> request) {
        try {
            String email = request.get("email");
            boolean success = passwordResetService.sendResetCode(email);

            if (success) {
                return ResponseEntity.ok(Map.of(
                        "success", true,
                        "message", "Құпия сөзді қалпына келтіру коды email-ге жіберілді"
                ));
            } else {
                return ResponseEntity.badRequest().body(Map.of(
                        "success", false,
                        "message", "Бұл email тіркелмеген"
                ));
            }
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of(
                    "success", false,
                    "message", "Қате орын алды: " + e.getMessage()
            ));
        }
    }

    @PostMapping("/verify-reset-code")
    public ResponseEntity<?> verifyResetCode(@RequestBody Map<String, String> request) {
        try {
            String email = request.get("email");
            String code = request.get("code");
            boolean isValid = passwordResetService.verifyResetCode(email, code);

            if (isValid) {
                return ResponseEntity.ok(Map.of(
                        "success", true,
                        "message", "Код дұрыс"
                ));
            } else {
                return ResponseEntity.badRequest().body(Map.of(
                        "success", false,
                        "message", "Қате код немесе кодтың мерзімі аяқталды"
                ));
            }
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of(
                    "success", false,
                    "message", "Қате орын алды: " + e.getMessage()
            ));
        }
    }

    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(@RequestBody Map<String, String> request) {
        try {
            String email = request.get("email");
            String code = request.get("code");
            String newPassword = request.get("newPassword");

            boolean success = passwordResetService.resetPassword(email, code, newPassword);

            if (success) {
                return ResponseEntity.ok(Map.of(
                        "success", true,
                        "message", "Құпия сөз сәтті өзгертілді"
                ));
            } else {
                return ResponseEntity.badRequest().body(Map.of(
                        "success", false,
                        "message", "Құпия сөзді өзгерту кезінде қате орын алды"
                ));
            }
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of(
                    "success", false,
                    "message", "Қате орын алды: " + e.getMessage()
            ));
        }
    }
}