package com.EducationVision.controller;

import com.EducationVision.model.ChatRequest;
import com.EducationVision.service.GeminiService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/chatbot")
@CrossOrigin(origins = "*") // allow frontend calls
public class ChatbotController {

    private final GeminiService geminiService;

    public ChatbotController(GeminiService geminiService) {
        this.geminiService = geminiService;
    }

    @PostMapping("/ask")
    public String chat(@RequestBody ChatRequest request) {
        return geminiService.generateText(request.getMessage());
    }
}
