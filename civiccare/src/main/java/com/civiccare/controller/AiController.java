package com.civiccare.controller;

import com.civiccare.dto.AISuggestion;
import com.civiccare.service.AIService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/ai")
public class AiController {

    private final AIService aiService;

    public AiController(AIService aiService) {
        this.aiService = aiService;
    }

    @PostMapping("/predict")
    public AISuggestion predict(
            @RequestBody AIRequest request) {

        return aiService.analyzeComplaint(
                request.getDescription()
        );
    }

    public static class AIRequest {

        private String description;

        public String getDescription() {
            return description;
        }

        public void setDescription(String description) {
            this.description = description;
        }
    }
}