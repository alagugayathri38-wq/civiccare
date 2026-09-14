package com.civiccare.controller;

import com.civiccare.entity.Notification;
import com.civiccare.service.NotificationService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/notifications")
public class NotificationController {

    private final NotificationService service;

    public NotificationController(NotificationService service) {
        this.service = service;
    }

    // Create notification
    @PostMapping
    public Notification create(
            @RequestBody Notification notification) {

        return service.createNotification(notification);
    }

    // Get all notifications
    @GetMapping
    public List<Notification> getAll() {

        return service.getAllNotifications();
    }

    // Get by recipient
    @GetMapping("/recipient/{recipient}")
    public List<Notification> getByRecipient(
            @PathVariable String recipient) {

        return service.getByRecipient(recipient);
    }

    // Mark as read
    @PutMapping("/{id}/read")
    public Notification markRead(
            @PathVariable Long id) {

        return service.markAsRead(id);
    }

    // Delete
    @DeleteMapping("/{id}")
    public String delete(
            @PathVariable Long id) {

        service.deleteNotification(id);

        return "Deleted successfully";
    }

    // Admin notifications
    @GetMapping("/admin")
    public List<Notification> getAdminNotifications() {

        return service.getAdminNotifications();
    }

    // Particular citizen's notifications
    @GetMapping("/user/{userId}")
    public List<Notification> getUserNotifications(
            @PathVariable Long userId) {

        return service.getUserNotifications(userId);
    }

    @GetMapping("/admin/unread")
    public boolean hasUnreadAdminNewComplaint() {

        return service.hasUnreadAdminNewComplaint();
    }

    @GetMapping("/user/{userId}/unread")
    public boolean hasUnreadCitizenNotifications(
            @PathVariable Long userId) {

        return service.hasUnreadCitizenNotifications(userId);
    }
}