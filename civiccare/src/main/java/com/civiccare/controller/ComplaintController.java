package com.civiccare.controller;

import com.civiccare.entity.Complaint;
import com.civiccare.service.ComplaintService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/complaints")
public class ComplaintController {

    private final ComplaintService service;

    public ComplaintController(ComplaintService service) {
        this.service = service;
    }

    // POST API - create complaint
    @PostMapping
    public Complaint addComplaint(@RequestBody Complaint complaint) {
        return service.addComplaint(complaint);
    }

    // GET API - fetch complaints
    @GetMapping
    public List<Complaint> getAllComplaints() {
        return service.getAllComplaints();
    }

    @PutMapping("/{id}/status")
    public Complaint updateStatus(@PathVariable Long id,
                                  @RequestParam String status) {
        Complaint complaint = service.getComplaintById(id);

        complaint.setStatus(status);

        return service.addComplaint(complaint);
    }

    @DeleteMapping("/{id}")
    public String deleteComplaint(@PathVariable Long id) {
        service.deleteComplaint(id);
        return "Complaint deleted successfully";
    }

    @GetMapping("/location/{location}")
    public List<Complaint> getComplaintsByLocation(@PathVariable String location) {
        return service.getComplaintsByLocation(location);
    }

    @GetMapping("/status/{status}")
    public List<Complaint> getComplaintsByStatus(@PathVariable String status) {
        return service.getComplaintsByStatus(status);
    }
}