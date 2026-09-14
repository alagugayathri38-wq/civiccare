package com.civiccare.service;

import com.civiccare.entity.Analytics;
import com.civiccare.repository.ComplaintRepository;
import com.civiccare.repository.UserRepository;
import org.springframework.stereotype.Service;

@Service
public class AnalyticsService {

    private final ComplaintRepository complaintRepository;
    private final UserRepository userRepository;

    public AnalyticsService(
            ComplaintRepository complaintRepository,
            UserRepository userRepository) {

        this.complaintRepository = complaintRepository;
        this.userRepository = userRepository;
    }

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
}