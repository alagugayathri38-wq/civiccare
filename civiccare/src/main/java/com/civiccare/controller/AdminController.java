package com.civiccare.controller;

import com.civiccare.entity.Complaint;
import com.civiccare.entity.User;
import com.civiccare.service.ComplaintService;
import com.civiccare.service.UserService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/admin")
public class AdminController {

    private final ComplaintService complaintService;
    private final UserService userService;

    public AdminController(ComplaintService complaintService,
                           UserService userService) {
        this.complaintService = complaintService;
        this.userService = userService;
    }

    @GetMapping("/complaints")
    public List<Complaint> getAllComplaints() {
        return complaintService.getAllComplaints();
    }

    @GetMapping("/users")
    public List<User> getAllUsers() {
        return userService.getAllUsers();
    }
}