package com.civiccare.entity;

public class Analytics {

    private long totalComplaints;
    private long resolvedComplaints;
    private long pendingComplaints;
    private long totalUsers;

    public Analytics(long totalComplaints,
                     long resolvedComplaints,
                     long pendingComplaints,
                     long totalUsers) {

        this.totalComplaints = totalComplaints;
        this.resolvedComplaints = resolvedComplaints;
        this.pendingComplaints = pendingComplaints;
        this.totalUsers = totalUsers;
    }

    public long getTotalComplaints() {
        return totalComplaints;
    }

    public long getResolvedComplaints() {
        return resolvedComplaints;
    }

    public long getPendingComplaints() {
        return pendingComplaints;
    }

    public long getTotalUsers() {
        return totalUsers;
    }
}