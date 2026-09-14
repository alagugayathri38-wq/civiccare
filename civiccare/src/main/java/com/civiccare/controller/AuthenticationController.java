package com.civiccare.controller;

import com.civiccare.entity.Authentication;
import com.civiccare.service.AuthenticationService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
public class AuthenticationController {

    private final AuthenticationService service;

    public AuthenticationController(AuthenticationService service) {
        this.service = service;
    }

    @PostMapping("/register")
    public Authentication register(
            @RequestBody Authentication auth) {

        return service.register(auth);
    }

    @PostMapping("/login")
    public String login(
            @RequestParam String email,
            @RequestParam String password) {

        return service.login(email, password);
    }

    @GetMapping("/role/{email}")
    public String getRole(
            @PathVariable String email) {

        Authentication auth = service.getByEmail(email);

        return auth.getRole();
    }
}