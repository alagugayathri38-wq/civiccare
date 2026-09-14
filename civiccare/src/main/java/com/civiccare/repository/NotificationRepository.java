package com.civiccare.repository;

import com.civiccare.entity.Notification;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface NotificationRepository
        extends JpaRepository<Notification, Long> {

    // Admin notifications
    List<Notification> findByRecipientOrderByIdDesc(
            String recipient
    );

    // IMPORTANT:
    // Citizen notifications must filter by BOTH recipient AND userId
    List<Notification> findByRecipientAndUserIdOrderByIdDesc(
            String recipient,
            Long userId
    );

    // Notifications belonging to a particular complaint
    List<Notification> findByComplaintIdAndRecipient(
            Long complaintId,
            String recipient
    );

    // Prevent duplicate notification types for a complaint
    boolean existsByComplaintIdAndRecipientAndType(
            Long complaintId,
            String recipient,
            String type
    );

    // Admin notification dot
    boolean existsByRecipientAndTypeAndStatus(
            String recipient,
            String type,
            String status
    );

    boolean existsByRecipientAndUserIdAndStatus(
            String recipient,
            Long userId,
            String status
    );
}