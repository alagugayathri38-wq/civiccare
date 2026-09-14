package com.civiccare.controller;

import com.civiccare.entity.Admin;
import com.civiccare.service.AdminService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/admins")
public class AdminController {

    private final AdminService service;

    public AdminController(AdminService service) {
        this.service = service;
    }

    // Create Admin
    @PostMapping
    public Admin addAdmin(@RequestBody Admin admin) {
        return service.addAdmin(admin);
    }

    // Get All Admins
    @GetMapping
    public List<Admin> getAllAdmins() {
        return service.getAllAdmins();
    }

    // Get Admin By Id
    @GetMapping("/{id}")
    public Admin getAdminById(@PathVariable Long id) {
        return service.getAdminById(id);
    }

    // Update Admin
    @PutMapping("/{id}")
    public Admin updateAdmin(@PathVariable Long id,
                             @RequestBody Admin admin) {
        return service.updateAdmin(id, admin);
    }

    // Delete Admin
    @DeleteMapping("/{id}")
    public String deleteAdmin(@PathVariable Long id) {
        service.deleteAdmin(id);
        return "Admin deleted successfully";
    }

    @PostMapping("/login")
    public Admin login(
            @RequestParam String email,
            @RequestParam String password) {

        return service.login(email, password);
    }
}