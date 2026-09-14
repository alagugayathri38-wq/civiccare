package com.civiccare.controller;

import com.civiccare.dto.DashboardStats;
import com.civiccare.entity.Complaint;
import com.civiccare.repository.ComplaintRepository;
import com.civiccare.service.ComplaintService;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;
import com.civiccare.dto.AISuggestion;
import com.civiccare.service.AIService;

import java.io.File;
import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/complaints")
public class ComplaintController {

    private final ComplaintService service;
    private final ComplaintRepository complaintRepository;
    private final AIService aiService;

    public ComplaintController(
            ComplaintService service,
            ComplaintRepository complaintRepository,
            AIService aiService) {

        this.service = service;
        this.complaintRepository = complaintRepository;
        this.aiService = aiService;
    }

    @PostMapping
    public Complaint addComplaint(
            @RequestBody Complaint complaint) {

        return service.addComplaint(complaint);
    }

    @GetMapping
    public List<Complaint> getAllComplaints() {

        return service.getAllComplaints();
    }

    @DeleteMapping("/{id}")
    public String deleteComplaint(
            @PathVariable Long id) {

        service.deleteComplaint(id);

        return "Complaint deleted successfully";
    }

    @GetMapping("/location/{location}")
    public List<Complaint> getComplaintsByLocation(
            @PathVariable String location) {

        return service.getComplaintsByLocation(location);
    }

    @GetMapping("/status/{status}")
    public List<Complaint> getComplaintsByStatus(
            @PathVariable String status) {

        return service.getComplaintsByStatus(status);
    }

    @GetMapping("/category/{category}")
    public List<Complaint> getByCategory(
            @PathVariable String category) {

        return service.getByCategory(category);
    }

    @GetMapping("/priority/{priority}")
    public List<Complaint> getByPriority(
            @PathVariable String priority) {

        return service.getByPriority(priority);
    }

    @PutMapping("/{id}/status")
    public Complaint updateStatus(
            @PathVariable Long id,
            @RequestParam String status,
            @RequestParam String role) {

        if (!role.equalsIgnoreCase("ADMIN")) {
            throw new RuntimeException(
                    "Only Admin can update complaint status");
        }

        return service.updateStatus(id, status);
    }

    @PutMapping("/{id}/rating")
    public Complaint addRating(
            @PathVariable Long id,
            @RequestParam Integer rating) {

        return service.addRating(id, rating);
    }

    @PutMapping("/{id}/assign")
    public Complaint assignDepartment(
            @PathVariable Long id,
            @RequestParam String department) {

        return service.assignDepartment(id, department);
    }

    @GetMapping("/search")
    public List<Complaint> searchByTitle(
            @RequestParam String title) {

        return service.searchByTitle(title);
    }

    @PostMapping("/upload")
    public String uploadImage(
            @RequestParam("file") MultipartFile file)
            throws IOException {

        String uploadDir =
                System.getProperty("user.dir")
                        + "/uploads/";

        File directory = new File(uploadDir);

        if (!directory.exists()) {
            directory.mkdirs();
        }

        String fileName =
                System.currentTimeMillis()
                        + "_"
                        + file.getOriginalFilename();

        File destination =
                new File(uploadDir + fileName);

        file.transferTo(destination);

        System.out.println(
                "Image saved to: "
                        + destination.getAbsolutePath());

        return "http://localhost:8080/uploads/" + fileName;
    }

    @PutMapping("/{id}/image")
    public Complaint updateImage(
            @PathVariable Long id,
            @RequestParam String imageUrl) {

        return service.updateImage(id, imageUrl);
    }

    @GetMapping("/user/{userId}")
    public List<Complaint> getComplaintsByUserId(
            @PathVariable Long userId) {

        return service.getComplaintsByUserId(userId);
    }

    @GetMapping("/count/category/{category}")
    public long getComplaintCountByCategory(
            @PathVariable String category) {

        return service.getComplaintCountByCategory(category);
    }

    @GetMapping("/count/location/{location}")
    public long getComplaintCountByLocation(
            @PathVariable String location) {

        return service.getComplaintCountByLocation(location);
    }

    @GetMapping("/analytics/top-location")
    public String getTopReportedLocation() {

        return service.getTopReportedLocation();
    }

    @GetMapping("/analytics/resolution-percentage")
    public double getResolutionPercentage() {

        return service.getResolutionPercentage();
    }

    @PutMapping("/{id}/support")
    public Complaint supportComplaint(
            @PathVariable Long id) {

        return service.supportComplaint(id);
    }

    @GetMapping("/track/{trackingNumber}")
    public Complaint trackComplaint(
            @PathVariable String trackingNumber) {

        return service.getByTrackingNumber(
                trackingNumber);
    }

    @PutMapping("/{id}/escalate")
    public Complaint escalateComplaint(
            @PathVariable Long id) {

        return service.escalateComplaint(id);
    }

    @GetMapping("/{id}")
    public Complaint getComplaintById(
            @PathVariable Long id) {

        return service.getComplaintById(id);
    }

    @PutMapping("/{id}/feedback")
    public Complaint addFeedback(
            @PathVariable Long id,
            @RequestParam String feedback) {

        return service.addFeedback(id, feedback);
    }

    @PutMapping("/{id}/reopen")
    public Complaint reopenComplaint(
            @PathVariable Long id) {

        return service.reopenComplaint(id);
    }

    @GetMapping("/analytics/top-category")
    public String getTopCategory() {

        return service.getTopCategory();
    }

    @GetMapping("/analytics/most-supported")
    public Complaint getMostSupportedComplaint() {

        return service.getMostSupportedComplaint();
    }

    @PutMapping("/{id}/reassign")
    public Complaint reassignDepartment(
            @PathVariable Long id,
            @RequestParam String department) {

        return service.reassignDepartment(
                id,
                department);
    }

    @GetMapping("/trending")
    public List<Complaint> getTrendingComplaints() {

        return service.getTrendingComplaints();
    }

    @GetMapping("/dashboard")
    public DashboardStats getDashboardStats() {

        return service.getDashboardStats();
    }

    @GetMapping("/analytics/reopened")
    public long getReopenedComplaintsCount() {

        return service.getReopenedComplaintsCount();
    }

    @GetMapping("/analytics/best-department")
    public String getBestPerformingDepartment() {

        return service.getBestPerformingDepartment();
    }

    @PutMapping("/{id}/start")
    public Complaint startWork(
            @PathVariable Long id) {

        return service.startWork(id);
    }

    @PutMapping("/{id}/remarks")
    public Complaint addAdminRemark(
            @PathVariable Long id,
            @RequestParam String remark) {

        return service.addAdminRemark(id, remark);
    }

    @GetMapping("/my")
    public List<Complaint> getMyComplaints() {

        return complaintRepository.findAll();
    }

    @PutMapping("/{id}/take-over")
    public Complaint takeOverComplaint(
            @PathVariable Long id) {

        return service.takeOverComplaint(id);
    }
    @PostMapping("/ai-suggest")
    public AISuggestion getAISuggestion(
            @RequestParam String description) {

        return aiService.analyzeComplaint(description);
    }
}
