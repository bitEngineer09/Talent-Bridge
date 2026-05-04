package com.talentBridge.talentBridge.services;

import lombok.RequiredArgsConstructor;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class EmailService {

    private final JavaMailSender mailSender;

    public void sendAssignmentEmail(
            String toEmail,
            String technicianName,
            String address,
            String phone,
            String serviceName,
            String customerName
    ) {
        SimpleMailMessage message = new SimpleMailMessage();

        message.setTo(toEmail);
        message.setSubject("New Task Assigned - TalentBridge");

        message.setText(
                "Hello " + technicianName + ",\n\n" +
                        "You have been assigned a new task.\n\n" +

                        "Customer Name: " + customerName + "\n" +   // NEW
                        "Service: " + serviceName + "\n" +
                        "Address: " + address + "\n" +
                        "Customer Phone: " + phone + "\n\n" +

                        "Please login and start working.\n\n" +
                        "Regards,\nTalentBridge Team"
        );

        mailSender.send(message);
    }
}