package com.civiccare.service;

import com.civiccare.entity.Notification;
import com.civiccare.repository.NotificationRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class NotificationService {

    private final NotificationRepository repository;

    public NotificationService(NotificationRepository repository) {
        this.repository = repository;
    }

    // Create notification
    public Notification createNotification(
            Notification notification) {

        notification.setStatus("UNREAD");

        return repository.save(notification);
    }

    // Get all notifications
    public List<Notification> getAllNotifications() {
        return repository.findAll();
    }

    // Get notifications by recipient
    public List<Notification> getByRecipient(
            String recipient) {

        return repository.findByRecipientOrderByIdDesc(recipient);
    }

    // Mark notification as read
    public Notification markAsRead(Long id) {

        Notification notification =
                repository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Notification not found"));

        notification.setStatus("READ");

        return repository.save(notification);
    }

    // Delete notification
    public void deleteNotification(Long id) {
        repository.deleteById(id);
    }

    // Admin notifications
    public List<Notification> getAdminNotifications() {

        return repository
                .findByRecipientOrderByIdDesc("ADMIN");
    }


    // Notifications for a particular citizen
    public List<Notification> getUserNotifications(Long userId) {

        System.out.println("=================================");
        System.out.println("GET USER NOTIFICATIONS");
        System.out.println("Requested User ID: " + userId);

        List<Notification> userNotifications =
                repository.findByRecipientAndUserIdOrderByIdDesc(
                        "USER",
                        userId
                );

        System.out.println(
                "Notifications for User "
                        + userId
                        + ": "
                        + userNotifications.size()
        );

        for (Notification notification : userNotifications) {

            System.out.println(
                    "Notification ID: "
                            + notification.getId()
                            + " | User ID: "
                            + notification.getUserId()
                            + " | Complaint ID: "
                            + notification.getComplaintId()
                            + " | Type: "
                            + notification.getType()
                            + " | Status: "
                            + notification.getStatus()
            );
        }

        System.out.println("=================================");

        return userNotifications;
    }

    public boolean hasUnreadAdminNewComplaint() {

        return repository
                .existsByRecipientAndTypeAndStatus(
                        "ADMIN",
                        "ADMIN_NEW",
                        "UNREAD");
    }

    public boolean hasUnreadCitizenNotifications(
            Long userId) {

        return repository
                .existsByRecipientAndUserIdAndStatus(
                        "USER",
                        userId,
                        "UNREAD"
                );
    }

}