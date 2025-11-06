package com.example.carrentalsystem.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import java.util.Date;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    @Value("${spring.mail.username}")
    private String fromEmail;

    @Value("${email.company.name}")
    private String companyName;

    @Async
    public void sendPasswordResetCode(String toEmail, String code) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

            String subject = "🔐 " + companyName + " - Құпия сөзді қалпына келтіру";
            String htmlContent = buildResetEmailHtml(code);

            helper.setFrom(fromEmail, companyName);
            helper.setTo(toEmail);
            helper.setSubject(subject);
            helper.setText(htmlContent, true);
            helper.setSentDate(new Date());

            mailSender.send(message);
            System.out.println("✅ Password reset email sent successfully to: " + toEmail);

        } catch (MessagingException e) {
            System.err.println("❌ Failed to send email to: " + toEmail);
            System.err.println("Error: " + e.getMessage());
            throw new RuntimeException("Email sending failed: " + e.getMessage(), e);
        } catch (Exception e) {
            System.err.println("❌ Unexpected error sending email to: " + toEmail);
            e.printStackTrace();
            throw new RuntimeException("Email sending failed", e);
        }
    }

    private String buildResetEmailHtml(String code) {
        return String.format("""
            <!DOCTYPE html>
            <html lang="kk">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Құпия сөзді қалпына келтіру</title>
                <style>
                    * {
                        margin: 0;
                        padding: 0;
                        box-sizing: border-box;
                    }
                    body {
                        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                        line-height: 1.6;
                        color: #333;
                        background: linear-gradient(135deg, #667eea 0%%, #764ba2 100%%);
                        min-height: 100vh;
                        padding: 20px;
                    }
                    .container {
                        max-width: 600px;
                        margin: 0 auto;
                        background: #ffffff;
                        border-radius: 15px;
                        overflow: hidden;
                        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
                    }
                    .header {
                        background: linear-gradient(135deg, #667eea 0%%, #764ba2 100%%);
                        color: white;
                        padding: 40px 20px;
                        text-align: center;
                    }
                    .header h1 {
                        margin: 0;
                        font-size: 28px;
                        font-weight: 600;
                    }
                    .header-icon {
                        font-size: 48px;
                        margin-bottom: 15px;
                    }
                    .content {
                        padding: 40px;
                    }
                    .greeting {
                        font-size: 18px;
                        margin-bottom: 20px;
                        color: #555;
                    }
                    .code-container {
                        background: linear-gradient(135deg, #f093fb 0%%, #f5576c 100%%);
                        border-radius: 12px;
                        padding: 25px;
                        text-align: center;
                        margin: 30px 0;
                        box-shadow: 0 5px 15px rgba(0,0,0,0.1);
                    }
                    .code {
                        font-size: 42px;
                        font-weight: bold;
                        color: white;
                        letter-spacing: 10px;
                        font-family: 'Courier New', monospace;
                        text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
                    }
                    .instructions {
                        background: #e7f3ff;
                        border-left: 5px solid #007bff;
                        padding: 20px;
                        margin: 25px 0;
                        border-radius: 8px;
                    }
                    .instructions h3 {
                        color: #007bff;
                        margin-bottom: 10px;
                    }
                    .warning {
                        background: #ffeaa7;
                        border: 2px solid #fdcb6e;
                        border-radius: 8px;
                        padding: 15px;
                        margin: 20px 0;
                        text-align: center;
                    }
                    .warning-icon {
                        font-size: 24px;
                        margin-right: 10px;
                    }
                    .footer {
                        background: #f8f9fa;
                        padding: 25px;
                        text-align: center;
                        color: #6c757d;
                        border-top: 1px solid #dee2e6;
                    }
                    .contact-info {
                        margin-top: 15px;
                        font-size: 14px;
                    }
                    .button {
                        display: inline-block;
                        background: linear-gradient(135deg, #667eea 0%%, #764ba2 100%%);
                        color: white;
                        padding: 12px 30px;
                        text-decoration: none;
                        border-radius: 25px;
                        margin: 10px 0;
                        font-weight: 600;
                    }
                    @media (max-width: 600px) {
                        .content {
                            padding: 20px;
                        }
                        .code {
                            font-size: 32px;
                            letter-spacing: 8px;
                        }
                    }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <div class="header-icon">🔐</div>
                        <h1>Құпия сөзді қалпына келтіру</h1>
                    </div>
                    
                    <div class="content">
                        <p class="greeting">Сәлеметсіз бе, құрметті тұтынушы!</p>
                        
                        <p>Сіз <strong>EliteDrive</strong> автокөлік жалдау жүйесіндегі құпия сөзіңізді қалпына келтіру сұрауын жібердіңіз.</p>
                        
                        <div class="code-container">
                            <div class="code">%s</div>
                        </div>
                        
                        <div class="instructions">
                            <h3>📋 Нұсқаулық:</h3>
                            <p>Жоғарыдағы <strong>4 таңбалы кодты</strong> құпия сөзіңізді қалпына келтіру бетінде енгізіңіз.</p>
                        </div>
                        
                        <div class="warning">
                            <span class="warning-icon">⚠️</span>
                            <strong>ЕСКЕРТУ:</strong> Бұл код <strong>15 минут</strong> ішінде ғана жарамды. 
                            Егер сіз бұл сұрауды жібермеген болсаңыз, бұл хабарламаны елемеңіз.
                        </div>
                        
                        <p style="text-align: center; margin-top: 25px;">
                            <strong>Біз сіздің қауіпсіздігіңізбен айналысамыз! 🛡️</strong>
                        </p>
                    </div>
                    
                    <div class="footer">
                        <p><strong>&copy; 2024 %s</strong></p>
                        <p>Барлық құқықтар қорғалған</p>
                        <div class="contact-info">
                            <p>📧 Электрондық пошта: support@elitedrive.kz</p>
                            <p>📞 Телефон: +7 (777) 123-45-67</p>
                        </div>
                        <p style="margin-top: 15px; font-size: 12px; color: #999;">
                            Бұл хабарлама автоматты түрде жіберілді, оған жауап бермеңіз.
                        </p>
                    </div>
                </div>
            </body>
            </html>
            """, code, companyName);
    }

    // Альтернативный метод для простого текста
    @Async
    public void sendPasswordResetCodeSimple(String toEmail, String code) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, false, "UTF-8");

            helper.setFrom(fromEmail, companyName);
            helper.setTo(toEmail);
            helper.setSubject(companyName + " - Құпия сөзді қалпына келтіру");
            helper.setText(
                    "Сәлеметсіз бе!\\n\\n" +
                            "Сіз EliteDrive автокөлік жалдау жүйесіндегі құпия сөзіңізді қалпына келтіру сұрауын жібердіңіз.\\n\\n" +
                            "🔐 Құпия сөзді қалпына келтіру коды: " + code + "\\n\\n" +
                            "⏰ Бұл код 15 минут ішінде ғана жарамды.\\n" +
                            "⚠ Егер сіз бұл сұрауды жібермеген болсаңыз, бұл хабарламаны елемеңіз.\\n\\n" +
                            "Құрметпен,\\n" +
                            companyName + " командасы\\n" +
                            "📧 support@elitedrive.kz\\n" +
                            "📞 +7 (777) 123-45-67"
            );

            mailSender.send(message);
            System.out.println("✅ Password reset email (simple) sent successfully to: " + toEmail);

        } catch (Exception e) {
            System.err.println("❌ Failed to send simple email to: " + toEmail);
            e.printStackTrace();
            throw new RuntimeException("Email sending failed", e);
        }
    }
}