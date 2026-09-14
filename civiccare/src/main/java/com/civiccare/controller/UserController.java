package com.civiccare.controller;

import com.civiccare.entity.User;
import com.civiccare.service.UserService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/users")
public class UserController {

    private final UserService service;

    public UserController(UserService service) {
        this.service = service;
    }

    @PostMapping
    public User addUser(@RequestBody User user) {
        return service.addUser(user);
    }

    @GetMapping
    public List<User> getAllUsers() {
        return service.getAllUsers();
    }

    @PutMapping("/{id}")
    public User updateUser(@PathVariable Long id,
                           @RequestBody User user) {
        return service.updateUser(id, user);
    }

    @PostMapping("/login")
    public User login(@RequestBody User user) {

        System.out.println("Login endpoint called");
        System.out.println("Email: " + user.getEmail());

        return service.login(user.getEmail(), user.getPassword());
    }
    @GetMapping("/test")
    public String test() {
        System.out.println("Test endpoint called");
        return "Backend Connected";
    }

    @GetMapping("/{id}")
    public User getUserById(@PathVariable Long id) {
        return service.getUserById(id);
    }

    @PutMapping("/{id}/profile")
    public User updateProfile(@PathVariable Long id,
                              @RequestBody User user) {
        return service.updateProfile(id, user);
    }

}