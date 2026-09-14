package com.civiccare.service;

import com.civiccare.entity.Complaint;
import com.civiccare.entity.Notification;
import com.civiccare.repository.ComplaintRepository;
import com.civiccare.repository.NotificationRepository;
import com.civiccare.dto.DashboardStats;
import org.springframework.stereotype.Service;
import org.springframework.scheduling.annotation.Scheduled;
import com.civiccare.repository.UserRepository;
import com.civiccare.entity.User;


import java.time.LocalDateTime;
import java.util.List;

@Service
public class ComplaintService {

    private final ComplaintRepository repository;
    private final NotificationRepository notificationRepository;
    private final ComplaintHistoryService historyService;

    private final UserRepository userRepository;
    private final EmailService emailService;

    public ComplaintService(
            ComplaintRepository repository,
            NotificationRepository notificationRepository,
            ComplaintHistoryService historyService,
            UserRepository userRepository,
            EmailService emailService) {

        this.repository = repository;
        this.notificationRepository = notificationRepository;
        this.historyService = historyService;
        this.userRepository = userRepository;
        this.emailService = emailService;
    }

    public Complaint addComplaint(Complaint complaint) {

        List<Complaint> existingComplaints =
                repository.findByTitleAndLocation(
                        complaint.getTitle(),
                        complaint.getLocation());

        if (!existingComplaints.isEmpty()) {
            throw new RuntimeException(
                    "Similar complaint already exists");
        }

        if (complaint.getCategory() != null) {
            complaint.setCategory(
                    complaint.getCategory().trim().toUpperCase());
        }


        String trackingNumber =
                "CC" + System.currentTimeMillis();

        complaint.setTrackingNumber(trackingNumber);

        System.out.println("ADD COMPLAINT METHOD CALLED");

        if (complaint.getStatus() == null) {
            complaint.setStatus("PENDING");
        }

        if (complaint.getPriority() == null) {
            complaint.setPriority(
                    determinePriority(
                            complaint.getDescription()));
        }

        complaint.setCreatedAt(LocalDateTime.now());
        complaint.setUpdatedAt(LocalDateTime.now());

        if (complaint.getSupportCount() == null) {
            complaint.setSupportCount(0);
        }

        Complaint savedComplaint =
                repository.save(complaint);

        historyService.addHistory(
                savedComplaint.getId(),
                "Complaint Registered"
        );

        trackingNumber =
                "CC2026" + String.format(
                        "%04d",
                        savedComplaint.getId());

        savedComplaint.setTrackingNumber(
                trackingNumber);

        savedComplaint =
                repository.save(savedComplaint);

        /*
         * ADMIN NOTIFICATION
         *
         * Keep this because your admin notification
         * is already working correctly.
         */

        System.out.println("========================================");
        System.out.println("NEW COMPLAINT");
        System.out.println("Complaint ID: " + savedComplaint.getId());
        System.out.println("Complaint Title: " + savedComplaint.getTitle());
        System.out.println("Complaint User ID: " + savedComplaint.getUserId());
        System.out.println("========================================");
        Notification notification =
                new Notification();



        notification.setMessage(
                "\"" + savedComplaint.getTitle()
                        + "\" has been registered successfully.");

        notification.setRecipient("ADMIN");
        notification.setStatus("UNREAD");

        /*
         * If complaintId has been added to Notification,
         * store it here.
         */
        notification.setComplaintId(
                savedComplaint.getId());

        notification.setType("ADMIN_NEW");

        notificationRepository.save(notification);

        System.out.println("ADMIN NOTIFICATION SAVED");

        return savedComplaint;
    }

    public Complaint addComplaintWithImage(
            Complaint complaint,
            String imageUrl) {

        complaint.setImageUrl(imageUrl);

        return addComplaint(complaint);
    }

    public Complaint updateComplaint(
            Complaint complaint) {

        complaint.setUpdatedAt(
                LocalDateTime.now());

        return repository.save(complaint);
    }

    public List<Complaint> getAllComplaints() {

        List<Complaint> complaints = repository.findAll();

        complaints.sort((c1, c2) -> {

            int status1 = getStatusOrder(c1.getStatus());
            int status2 = getStatusOrder(c2.getStatus());

            if (status1 != status2) {
                return Integer.compare(status1, status2);
            }

            int priority1 = getPriorityOrder(c1.getPriority());
            int priority2 = getPriorityOrder(c2.getPriority());

            if (priority1 != priority2) {
                return Integer.compare(priority1, priority2);
            }

            if (c1.getCreatedAt() != null
                    && c2.getCreatedAt() != null) {

                return c2.getCreatedAt()
                        .compareTo(c1.getCreatedAt());
            }

            if (c1.getId() != null
                    && c2.getId() != null) {

                return c2.getId()
                        .compareTo(c1.getId());
            }

            return 0;
        });

        return complaints;
    }

    private int getStatusOrder(String status) {

        if (status == null) {
            return 99;
        }

        switch (status.toUpperCase()) {

            case "PENDING":
                return 1;

            case "REOPENED":
                return 2;

            case "IN_PROGRESS":
                return 3;

            case "ESCALATED":
                return 4;

            case "RESOLVED":
                return 5;

            default:
                return 99;
        }
    }

    private int getPriorityOrder(String priority) {

        if (priority == null) {
            return 99;
        }

        switch (priority.toUpperCase()) {

            case "CRITICAL":
                return 1;

            case "HIGH":
                return 2;

            case "MEDIUM":
                return 3;

            case "LOW":
                return 4;

            default:
                return 99;
        }
    }

    public Complaint getComplaintById(Long id) {

        return repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Complaint not found"));
    }

    public void deleteComplaint(Long id) {
        repository.deleteById(id);
    }

    public List<Complaint> getComplaintsByLocation(
            String location) {

        return repository.findByLocation(location);
    }

    public List<Complaint> getComplaintsByStatus(
            String status) {

        return repository.findByStatus(status);
    }

    public List<Complaint> getByCategory(
            String category) {

        return repository.findByCategory(category);
    }

    public List<Complaint> getByPriority(
            String priority) {

        return repository.findByPriority(priority);
    }

    public List<Complaint> getComplaintsByUserId(
            Long userId) {

        return repository.findByUserId(userId);
    }

    public Complaint addRating(
            Long id,
            Integer rating) {

        Complaint complaint =
                repository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Complaint not found"));

        complaint.setRating(rating);

        historyService.addHistory(
                complaint.getId(),
                "Citizen rated complaint : "
                        + rating + " Star(s)"
        );

        return repository.save(complaint);
    }

    public Complaint assignDepartment(
            Long id,
            String department) {

        Complaint complaint =
                repository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Complaint not found"));

        complaint.setAssignedDepartment(
                department);

        /*
         * HISTORY ONLY.
         *
         * No citizen notification here.
         */
        historyService.addHistory(
                complaint.getId(),
                "Complaint assigned to : "
                        + department
        );

        return repository.save(complaint);
    }

    public Complaint updateStatus(
            Long id,
            String status) {

        Complaint complaint =
                repository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Complaint not found"));

        if (complaint.getStatus()
                .equalsIgnoreCase(status)) {

            return complaint;
        }

        String oldStatus =
                complaint.getStatus();

        complaint.setStatus(status);

        repository.save(complaint);

        /*
         * HISTORY
         */
        if (!oldStatus.equals(status)) {

            historyService.addHistory(
                    complaint.getId(),
                    "Status changed from "
                            + oldStatus
                            + " to "
                            + status
            );
        }

        /*
         * RESOLVED:
         * Create ONLY a citizen notification.
         */
        if ("RESOLVED".equalsIgnoreCase(status)) {

            long days =
                    java.time.Duration.between(
                            complaint.getCreatedAt(),
                            java.time.LocalDateTime.now()
                    ).toDays();

            complaint.setResolutionDays(
                    (int) days);
        }

        complaint.setUpdatedAt(
                LocalDateTime.now());

        Complaint updatedComplaint =
                repository.save(complaint);


        /*
         * CITIZEN RESOLVED NOTIFICATION
         */
        if ("RESOLVED".equalsIgnoreCase(status)) {

            Notification notification =
                    new Notification();

            notification.setRecipient("USER");

            notification.setUserId(
                    complaint.getUserId());

            notification.setComplaintId(
                    complaint.getId());

            notification.setType(
                    "CITIZEN_RESOLVED");

            notification.setStatus("UNREAD");

            notification.setMessage(
                    "Your complaint \""
                            + complaint.getTitle()
                            + "\" has been resolved successfully."
            );

            notificationRepository.save(
                    notification);

            // =========================================
// SEND RESOLVED EMAIL TO CITIZEN
// =========================================

            if (complaint.getUserId() != null) {

                User user = userRepository.findById(
                        complaint.getUserId()
                ).orElse(null);

                if (user != null && user.getEmail() != null) {

                    emailService.sendComplaintResolvedEmail(
                            user.getEmail(),
                            complaint.getTitle()
                    );

                    System.out.println(
                            "RESOLVED EMAIL SENT TO: "
                                    + user.getEmail()
                    );

                } else {

                    System.out.println(
                            "USER OR EMAIL NOT FOUND"
                    );
                }
            }

            System.out.println(
                    "CITIZEN RESOLVED NOTIFICATION SAVED "
                            + "FOR USER ID: "
                            + complaint.getUserId());
        }

        return updatedComplaint;
    }

    public List<Complaint> searchByTitle(
            String title) {

        return repository
                .findByTitleContainingIgnoreCase(title);
    }

    public Complaint updateImage(
            Long id,
            String imageUrl) {

        Complaint complaint =
                repository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Complaint not found"));

        complaint.setImageUrl(imageUrl);

        historyService.addHistory(
                complaint.getId(),
                "Complaint image updated"
        );

        return repository.save(complaint);
    }

    public long getComplaintCountByCategory(
            String category) {

        return repository.countByCategory(category);
    }

    public long getComplaintCountByLocation(
            String location) {

        return repository.countByLocation(location);
    }

    public String getTopReportedLocation() {

        return repository.getTopReportedLocation();
    }

    public double getResolutionPercentage() {

        long total = repository.count();

        long resolved =
                repository.countByStatus("RESOLVED");

        if (total == 0) {
            return 0;
        }

        return ((double) resolved / total) * 100;
    }

    public Complaint supportComplaint(Long id) {

        Complaint complaint =
                repository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Complaint not found"));

        if (complaint.getSupportCount() == null) {
            complaint.setSupportCount(0);
        }

        complaint.setSupportCount(
                complaint.getSupportCount() + 1);

        if (complaint.getSupportCount() >= 10) {

            complaint.setPriority("HIGH");

        } else if (complaint.getSupportCount() >= 5) {

            complaint.setPriority("MEDIUM");

        } else {

            complaint.setPriority("LOW");
        }

        historyService.addHistory(
                complaint.getId(),
                "Complaint supported by citizen"
        );

        return repository.save(complaint);
    }

    public Complaint getByTrackingNumber(
            String trackingNumber) {

        return repository.findByTrackingNumber(
                trackingNumber);
    }

    public Complaint escalateComplaint(Long id) {

        Complaint complaint =
                repository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Complaint not found"));

        String oldStatus =
                complaint.getStatus();

        complaint.setStatus("ESCALATED");

        historyService.addHistory(
                complaint.getId(),
                "Status changed from "
                        + oldStatus
                        + " to ESCALATED"
        );

        /*
         * NO CITIZEN NOTIFICATION.
         * History only.
         */

        return repository.save(complaint);
    }

    public Complaint addFeedback(
            Long id,
            String feedback) {

        Complaint complaint =
                repository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Complaint not found"));

        complaint.setFeedback(feedback);

        historyService.addHistory(
                complaint.getId(),
                "Citizen submitted feedback"
        );

        return repository.save(complaint);
    }

    public Complaint reopenComplaint(Long id) {

        Complaint complaint =
                repository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Complaint not found"));

        complaint.setStatus("REOPENED");

        if (complaint.getReopenCount() == null) {
            complaint.setReopenCount(0);
        }

        complaint.setReopenCount(
                complaint.getReopenCount() + 1);

        historyService.addHistory(
                complaint.getId(),
                "Complaint Reopened"
        );

        /*
         * NO CITIZEN NOTIFICATION.
         * History only.
         */

        return repository.save(complaint);
    }

    public String getTopCategory() {

        long water =
                repository.countByCategory("WATER");

        long road =
                repository.countByCategory("ROAD");

        long electricity =
                repository.countByCategory(
                        "ELECTRICITY");

        long garbage =
                repository.countByCategory(
                        "GARBAGE");

        long max =
                Math.max(
                        Math.max(water, road),
                        Math.max(electricity, garbage));

        if (max == water) {
            return "WATER";
        }

        if (max == road) {
            return "ROAD";
        }

        if (max == electricity) {
            return "ELECTRICITY";
        }

        return "GARBAGE";
    }

    public Complaint getMostSupportedComplaint() {

        List<Complaint> complaints =
                repository
                        .findAllByOrderBySupportCountDesc();

        if (complaints.isEmpty()) {

            throw new RuntimeException(
                    "No complaints found");
        }

        return complaints.get(0);
    }

    public Complaint reassignDepartment(
            Long id,
            String department) {

        Complaint complaint =
                repository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Complaint not found"));

        String oldDepartment =
                complaint.getAssignedDepartment();

        complaint.setAssignedDepartment(
                department);

        historyService.addHistory(
                complaint.getId(),
                "Department changed from "
                        + oldDepartment
                        + " to "
                        + department
        );

        return repository.save(complaint);
    }

    private String determinePriority(
            String description) {

        if (description == null) {
            return "LOW";
        }

        String text =
                description.toLowerCase();

        if (text.contains("fire")
                || text.contains("gas leakage")
                || text.contains("electric wire")) {

            return "CRITICAL";
        }

        if (text.contains("water")
                || text.contains("road")) {

            return "MEDIUM";
        }

        return "LOW";
    }

    public List<Complaint> getTrendingComplaints() {

        return repository
                .findAllByOrderBySupportCountDesc();
    }

    public DashboardStats getDashboardStats() {

        DashboardStats stats =
                new DashboardStats();

        stats.setTotalComplaints(
                repository.count());

        stats.setPendingComplaints(
                repository.countByStatus("PENDING"));

        stats.setInProgressComplaints(
                repository.countByStatus(
                        "IN_PROGRESS"));

        stats.setResolvedComplaints(
                repository.countByStatus(
                        "RESOLVED"));

        stats.setEscalatedComplaints(
                repository.countByStatus(
                        "ESCALATED"));

        return stats;
    }

    public long getReopenedComplaintsCount() {

        return repository.findAll()
                .stream()
                .filter(c ->
                        c.getReopenCount() != null
                                && c.getReopenCount() > 0)
                .count();
    }

    public String getBestPerformingDepartment() {

        String bestDepartment = "No Data";
        double bestRate = -1;

        String[] departments = {
                "Water Department",
                "Road Department",
                "Electricity Department",
                "Sanitation Department"
        };

        for (String department : departments) {

            long total =
                    repository.countByAssignedDepartment(
                            department);

            long resolved =
                    repository.countByAssignedDepartmentAndStatus(
                            department,
                            "RESOLVED");

            if (total > 0) {

                double rate =
                        ((double) resolved / total) * 100;

                if (rate > bestRate) {

                    bestRate = rate;
                    bestDepartment = department;
                }
            }
        }

        return bestDepartment;
    }

    public String getBestDepartment() {
        return repository.findBestDepartment();
    }

    public Complaint startWork(Long id) {

        Complaint complaint =
                repository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Complaint not found"));

        if ("IN_PROGRESS"
                .equalsIgnoreCase(
                        complaint.getStatus())) {

            return complaint;
        }

        String oldStatus =
                complaint.getStatus();

        complaint.setStatus("IN_PROGRESS");

        complaint.setStartedAt(
                LocalDateTime.now());

        complaint.setUpdatedAt(
                LocalDateTime.now());

        /*
         * HISTORY ONLY.
         */
        historyService.addHistory(
                complaint.getId(),
                "Status changed from "
                        + oldStatus
                        + " to IN_PROGRESS"
        );

        return repository.save(complaint);
    }

    public Complaint addAdminRemark(
            Long id,
            String remark) {

        Complaint complaint =
                repository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Complaint not found"));

        complaint.setAdminRemarks(remark);

        complaint.setUpdatedAt(
                LocalDateTime.now());

        /*
         * HISTORY ONLY.
         */
        historyService.addHistory(
                complaint.getId(),
                "Admin Remark: " + remark
        );

        return repository.save(complaint);
    }

    /*
     * =========================================================
     * ADMIN TAKES OVER / VIEWS COMPLAINT
     * =========================================================
     *
     * This creates ONLY a CITIZEN notification.
     *
     * Admin already has the original "New Complaint Created"
     * notification. We don't create another admin notification.
     */
    public Complaint takeOverComplaint(Long id) {

        Complaint complaint =
                repository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Complaint not found"));

        System.out.println("========================================");
        System.out.println("ADMIN VIEWING COMPLAINT");
        System.out.println("Complaint ID: " + complaint.getId());
        System.out.println("Complaint Title: " + complaint.getTitle());
        System.out.println("Citizen User ID: " + complaint.getUserId());
        System.out.println("========================================");


        // =========================================
        // 1. MARK ADMIN_NEW NOTIFICATION AS READ
        // =========================================

        List<Notification> adminNotifications =
                notificationRepository
                        .findByComplaintIdAndRecipient(
                                complaint.getId(),
                                "ADMIN"
                        );

        for (Notification notification :
                adminNotifications) {

            if ("ADMIN_NEW".equalsIgnoreCase(
                    notification.getType())) {

                notification.setStatus("READ");

                notificationRepository.save(
                        notification
                );
            }
        }


        // =========================================
        // 2. ADD COMPLAINT HISTORY
        // =========================================

        historyService.addHistory(
                complaint.getId(),
                "Complaint Viewed by Administrator"
        );


        // =========================================
        // 3. CREATE CITIZEN RECEIVED NOTIFICATION
        // =========================================

        if (complaint.getUserId() == null) {

            System.out.println(
                    "ERROR: Complaint has no userId!"
            );

            return complaint;
        }


        boolean alreadyNotified =
                notificationRepository
                        .existsByComplaintIdAndRecipientAndType(
                                complaint.getId(),
                                "USER",
                                "CITIZEN_RECEIVED"
                        );


        if (!alreadyNotified) {

            Notification notification =
                    new Notification();

            notification.setMessage(
                    "Your complaint \""
                            + complaint.getTitle()
                            + "\" has been received by the administrator."
            );

            notification.setRecipient("USER");

            notification.setUserId(
                    complaint.getUserId()
            );

            notification.setComplaintId(
                    complaint.getId()
            );

            notification.setType(
                    "CITIZEN_RECEIVED"
            );

            notification.setStatus(
                    "UNREAD"
            );


            Notification saved =
                    notificationRepository.save(
                            notification
                    );


            System.out.println(
                    "========================================"
            );

            System.out.println(
                    "CITIZEN_RECEIVED CREATED"
            );

            System.out.println(
                    "Notification ID: "
                            + saved.getId()
            );

            System.out.println(
                    "User ID: "
                            + saved.getUserId()
            );

            System.out.println(
                    "Complaint ID: "
                            + saved.getComplaintId()
            );

            System.out.println(
                    "Status: "
                            + saved.getStatus()
            );

            System.out.println(
                    "========================================"
            );

        } else {

            System.out.println(
                    "CITIZEN_RECEIVED already exists"
            );
        }


        return complaint;
    }

    @Scheduled(fixedRate = 3600000) // runs every 1 hour
    public void automaticallyEscalateComplaints() {

        List<Complaint> complaints = repository.findAll();

        LocalDateTime now = LocalDateTime.now();

        for (Complaint complaint : complaints) {

            String status = complaint.getStatus();

            // Only unresolved complaints can be automatically escalated
            if (("PENDING".equalsIgnoreCase(status)
                    || "IN_PROGRESS".equalsIgnoreCase(status))
                    && complaint.getCreatedAt() != null) {

                long days =
                        java.time.Duration.between(
                                complaint.getCreatedAt(),
                                now
                        ).toDays();

                // Escalate after 3 days
                if (days >= 3) {

                    String oldStatus = complaint.getStatus();

                    complaint.setStatus("ESCALATED");
                    complaint.setUpdatedAt(now);

                    repository.save(complaint);

// CITIZEN ESCALATION NOTIFICATION
                    Notification notification = new Notification();

                    notification.setRecipient("USER");

                    notification.setUserId(
                            complaint.getUserId());

                    notification.setComplaintId(
                            complaint.getId());

                    notification.setType(
                            "CITIZEN_ESCALATED");

                    notification.setStatus("UNREAD");

                    notification.setMessage(
                            "Your complaint \""
                                    + complaint.getTitle()
                                    + "\" has been automatically escalated because it was not resolved within 3 days."
                    );

                    notificationRepository.save(notification);

                    historyService.addHistory(
                            complaint.getId(),
                            "Complaint automatically escalated after "
                                    + days
                                    + " days"
                    );

                    System.out.println(
                            "AUTO ESCALATED COMPLAINT: "
                                    + complaint.getId()
                    );
                }
            }
        }
    }
}