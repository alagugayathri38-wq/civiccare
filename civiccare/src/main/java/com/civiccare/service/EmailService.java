package com.civiccare.service;

import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private final JavaMailSender mailSender;

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    public void sendComplaintResolvedEmail(
            String email,
            String complaintTitle) {

        SimpleMailMessage message =
                new SimpleMailMessage();

        message.setTo(email);

        message.setSubject(
                "CivicCare - Complaint Resolved"
        );

        message.setText(
                "Dear Citizen,\n\n" +

                        "Your complaint \"" +
                        complaintTitle +
                        "\" has been resolved successfully.\n\n" +

                        "You can now login to CivicCare " +
                        "and provide your rating and feedback.\n\n" +

                        "Thank you for using CivicCare.\n\n" +

                        "CivicCare Team"
        );

        mailSender.send(message);
    }
}