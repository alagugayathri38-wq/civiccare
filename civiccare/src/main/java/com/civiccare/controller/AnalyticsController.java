package com.civiccare.controller;

import com.civiccare.entity.Analytics;
import com.civiccare.repository.ComplaintRepository;
import com.civiccare.repository.UserRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class AnalyticsController {

    private final ComplaintRepository complaintRepository;
    private final UserRepository userRepository;

    public AnalyticsController(
            ComplaintRepository complaintRepository,
            UserRepository userRepository) {

        this.complaintRepository = complaintRepository;
        this.userRepository = userRepository;
    }

    @GetMapping("/analytics")
    public Analytics getAnalytics() {

        long totalComplaints = complaintRepository.count();

        long resolvedComplaints =
                complaintRepository.countByStatus("RESOLVED");

        long pendingComplaints =
                complaintRepository.countByStatus("PENDING");

        long totalUsers = userRepository.count();

        return new Analytics(
                totalComplaints,
                resolvedComplaints,
                pendingComplaints,
                totalUsers
        );
    }
    @GetMapping("/analytics/dashboard")
    public java.util.Map<String, Object> dashboard() {

        java.util.Map<String, Object> data = new java.util.HashMap<>();

        long totalComplaints = complaintRepository.count();

        long pendingComplaints =
                complaintRepository.countByStatus("PENDING");

        long resolvedComplaints =
                complaintRepository.countByStatus("RESOLVED");

        long inProgressComplaints =
                complaintRepository.countByStatus("IN_PROGRESS");

        long totalUsers = userRepository.count();

        data.put("totalComplaints", totalComplaints);
        data.put("pendingComplaints", pendingComplaints);
        data.put("resolvedComplaints", resolvedComplaints);
        data.put("inProgressComplaints", inProgressComplaints);
        data.put("totalUsers", totalUsers);

        return data;
    }


}