package com.civiccare.service;

import com.civiccare.entity.Admin;
import com.civiccare.repository.AdminRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AdminService {

    private final AdminRepository repository;

    public AdminService(AdminRepository repository) {
        this.repository = repository;
    }

    public Admin addAdmin(Admin admin) {
        return repository.save(admin);
    }

    public List<Admin> getAllAdmins() {
        return repository.findAll();
    }

    public Admin getAdminById(Long id) {
        return repository.findById(id).orElse(null);
    }

    public Admin updateAdmin(Long id, Admin updatedAdmin) {
        Admin admin = repository.findById(id).orElse(null);

        if (admin != null) {
            admin.setName(updatedAdmin.getName());
            admin.setEmail(updatedAdmin.getEmail());
            admin.setPassword(updatedAdmin.getPassword());

            return repository.save(admin);
        }

        return null;
    }

    public void deleteAdmin(Long id) {
        repository.deleteById(id);
    }

    public Admin login(String email, String password) {

        Admin admin = repository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("Admin not found"));

        if (!admin.getPassword().equals(password)) {
            throw new RuntimeException("Invalid password");
        }

        return admin;
    }
}