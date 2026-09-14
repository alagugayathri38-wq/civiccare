package com.civiccare.service;

import com.civiccare.entity.Authentication;
import com.civiccare.repository.AuthenticationRepository;
import org.springframework.stereotype.Service;

@Service
public class AuthenticationService {

    private final AuthenticationRepository repository;

    public AuthenticationService(AuthenticationRepository repository) {
        this.repository = repository;
    }

    public Authentication register(Authentication auth) {
        return repository.save(auth);
    }

    public String login(String email, String password) {

        Authentication auth = repository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        if (!auth.getPassword().equals(password)) {
            return "Invalid Password";
        }

        return "Login Successful";
    }

    public Authentication getByEmail(String email) {
        return repository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));
    }
}