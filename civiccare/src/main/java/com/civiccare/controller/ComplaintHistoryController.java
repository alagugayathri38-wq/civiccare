package com.civiccare.controller;

import com.civiccare.entity.ComplaintHistory;
import com.civiccare.repository.ComplaintHistoryRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/history")
public class ComplaintHistoryController {

    private final ComplaintHistoryRepository repository;

    public ComplaintHistoryController(
            ComplaintHistoryRepository repository) {

        this.repository = repository;
    }

    @GetMapping("/complaint/{complaintId}")
    public List<ComplaintHistory> getHistory(
            @PathVariable Long complaintId) {

        return repository.findByComplaintId(complaintId);
    }

    @GetMapping
    public List<ComplaintHistory> getAllHistory() {
        return repository.findAll();
    }
}