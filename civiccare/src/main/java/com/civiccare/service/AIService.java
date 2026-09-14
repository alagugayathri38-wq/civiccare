
        package com.civiccare.service;

import com.civiccare.dto.AISuggestion;
import org.springframework.stereotype.Service;

@Service
public class AIService {

    public AISuggestion analyzeComplaint(String description) {

        if (description == null ||
                description.trim().isEmpty()) {

            return new AISuggestion(
                    "OTHER",
                    "LOW",
                    "General Administration"
            );
        }

        String text =
                description.toLowerCase();

        String category = "OTHER";
        String priority = "LOW";
        String department = "General Administration";


        // =========================
        // CATEGORY DETECTION
        // =========================

        if (text.contains("garbage")
                || text.contains("waste")
                || text.contains("dustbin")
                || text.contains("trash")
                || text.contains("rubbish")
                || text.contains("sanitation")
                || text.contains("overflowing garbage")
                || text.contains("garbage bin")
                || text.contains("waste collection")) {

            category = "GARBAGE";

        } else if (text.contains("electricity")
                || text.contains("electric")
                || text.contains("electric wire")
                || text.contains("current")
                || text.contains("street light")
                || text.contains("street lights")
                || text.contains("power")
                || text.contains("power cut")
                || text.contains("light not working")
                || text.contains("lights not working")) {

            category = "ELECTRICITY";

        } else if (text.contains("water")
                || text.contains("pipe")
                || text.contains("leak")
                || text.contains("drain")
                || text.contains("tap")) {

            category = "WATER";

        } else if (text.contains("road")
                || text.contains("pothole")
                || text.contains("traffic")
                || text.contains("road damage")) {

            category = "ROAD";
        }


        // =========================
        // PRIORITY DETECTION
        // =========================

        if (text.contains("fire")
                || text.contains("gas leakage")
                || text.contains("gas leak")
                || text.contains("electric wire")
                || text.contains("live wire")
                || text.contains("danger")
                || text.contains("accident")) {

            priority = "CRITICAL";

        } else if (text.contains("urgent")
                || text.contains("severe")
                || text.contains("major")
                || text.contains("overflow")
                || text.contains("blocked")) {

            priority = "HIGH";

        } else if (text.contains("water")
                || text.contains("road")
                || text.contains("pothole")
                || text.contains("garbage")
                || text.contains("electricity")) {

            priority = "MEDIUM";
        }


        // =========================
        // DEPARTMENT SUGGESTION
        // =========================

        if (category.equals("WATER")) {

            department = "Water Department";

        } else if (category.equals("ROAD")) {

            department = "Road Department";

        } else if (category.equals("ELECTRICITY")) {

            department = "Electricity Department";

        } else if (category.equals("GARBAGE")) {

            department = "Garbage Department";

        } else {

            department = "General Administration";
        }


        // =========================
        // RETURN AI RESULT
        // =========================

        return new AISuggestion(
                category,
                priority,
                department
        );
    }
}

