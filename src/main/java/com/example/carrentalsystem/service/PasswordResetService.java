package com.example.carrentalsystem.service;

import com.example.carrentalsystem.model.PasswordResetCode;
import com.example.carrentalsystem.model.Customer;
import com.example.carrentalsystem.repository.PasswordResetCodeRepository;
import com.example.carrentalsystem.repository.CustomerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.Optional;
import java.util.Random;

@Service
public class PasswordResetService {

    @Autowired
    private PasswordResetCodeRepository passwordResetCodeRepository;

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private EmailService emailService;

    public boolean sendResetCode(String email) {
        try {
            System.out.println("🔄 Starting password reset process for: " + email);

            // Проверяем существует ли пользователь с таким email
            Optional<Customer> customer = customerRepository.findByEmail(email);
            if (customer.isEmpty()) {
                System.out.println("❌ User not found with email: " + email);
                return false;
            }

            // Удаляем старые коды для этого email
            passwordResetCodeRepository.deleteByEmail(email);
            System.out.println("✅ Deleted old reset codes for: " + email);

            // Генерируем 4-значный код
            String code = generateRandomCode();
            System.out.println("✅ Generated reset code: " + code + " for: " + email);

            // Сохраняем код в базу
            PasswordResetCode resetCode = new PasswordResetCode(email, code);
            passwordResetCodeRepository.save(resetCode);
            System.out.println("✅ Saved reset code to database");

            // Отправляем email
            emailService.sendPasswordResetCode(email, code);
            System.out.println("✅ Email sent successfully to: " + email);

            return true;

        } catch (Exception e) {
            System.err.println("❌ Error in sendResetCode for: " + email);
            System.err.println("Error message: " + e.getMessage());
            e.printStackTrace();
            return false;
        }
    }

    // Остальные методы остаются такими же как ранее...
    public boolean verifyResetCode(String email, String code) {
        try {
            Optional<PasswordResetCode> resetCode = passwordResetCodeRepository
                    .findByEmailAndCodeAndUsedFalse(email, code);

            if (resetCode.isPresent()) {
                PasswordResetCode codeEntity = resetCode.get();

                if (LocalDateTime.now().isAfter(codeEntity.getExpiresAt())) {
                    passwordResetCodeRepository.delete(codeEntity);
                    System.out.println("❌ Reset code expired for: " + email);
                    return false;
                }
                System.out.println("✅ Reset code verified for: " + email);
                return true;
            }
            System.out.println("❌ Invalid reset code for: " + email);
            return false;

        } catch (Exception e) {
            System.err.println("❌ Error verifying reset code for: " + email);
            e.printStackTrace();
            return false;
        }
    }

    public boolean resetPassword(String email, String code, String newPassword) {
        try {
            Optional<PasswordResetCode> resetCode = passwordResetCodeRepository
                    .findByEmailAndCodeAndUsedFalse(email, code);

            if (resetCode.isPresent()) {
                PasswordResetCode codeEntity = resetCode.get();

                if (LocalDateTime.now().isAfter(codeEntity.getExpiresAt())) {
                    passwordResetCodeRepository.delete(codeEntity);
                    return false;
                }

                Optional<Customer> customer = customerRepository.findByEmail(email);
                if (customer.isPresent()) {
                    Customer customerEntity = customer.get();
                    customerEntity.setPassword(newPassword);
                    customerRepository.save(customerEntity);

                    codeEntity.setUsed(true);
                    passwordResetCodeRepository.save(codeEntity);

                    System.out.println("✅ Password reset successfully for: " + email);
                    return true;
                }
            }
            return false;

        } catch (Exception e) {
            System.err.println("❌ Error resetting password for: " + email);
            e.printStackTrace();
            return false;
        }
    }

    private String generateRandomCode() {
        Random random = new Random();
        int code = 1000 + random.nextInt(9000);
        return String.valueOf(code);
    }
}