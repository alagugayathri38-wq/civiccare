package com.civiccare.service;

import com.civiccare.entity.Complaint;
import com.civiccare.repository.ComplaintRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ComplaintService {

    private final ComplaintRepository repository;

    public ComplaintService(ComplaintRepository repository) {
        this.repository = repository;
    }

    // Create complaint
    public Complaint addComplaint(Complaint complaint) {
        complaint.setStatus("PENDING");
        return repository.save(complaint);
    }

    // Get all complaints
    public List<Complaint> getAllComplaints() {
        return repository.findAll();
    }

    public Complaint getComplaintById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Complaint not found"));
    }

    public void deleteComplaint(Long id) {
        repository.deleteById(id);
    }

    public List<Complaint> getComplaintsByLocation(String location) {
        return repository.findByLocation(location);
    }

    public List<Complaint> getComplaintsByStatus(String status) {
        return repository.findByStatus(status);
    }
}