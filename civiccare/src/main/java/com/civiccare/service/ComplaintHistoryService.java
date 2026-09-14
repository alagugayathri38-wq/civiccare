package com.civiccare.service;

import com.civiccare.entity.ComplaintHistory;
import com.civiccare.repository.ComplaintHistoryRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ComplaintHistoryService {

    private final ComplaintHistoryRepository repository;

    public ComplaintHistoryService(
            ComplaintHistoryRepository repository) {
        this.repository = repository;
    }

    public ComplaintHistory saveHistory(
            Long complaintId,
            String action) {

        ComplaintHistory history =
                new ComplaintHistory();

        history.setComplaintId(complaintId);
        history.setAction(action);
        history.setTimestamp(LocalDateTime.now());

        return repository.save(history);
    }

    public List<ComplaintHistory> getHistoryByComplaintId(
            Long complaintId) {

        return repository.findByComplaintId(complaintId);
    }

    public void addHistory(
            Long complaintId,
            String action) {

        ComplaintHistory history =
                new ComplaintHistory();

        history.setComplaintId(complaintId);
        history.setAction(action);
        history.setTimestamp(LocalDateTime.now());

        repository.save(history);
    }

    public List<ComplaintHistory>
    getComplaintTimeline(Long complaintId) {

        return repository.findByComplaintId(
                complaintId);
    }
}