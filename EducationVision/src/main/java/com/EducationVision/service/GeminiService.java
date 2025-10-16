package com.EducationVision.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import java.util.*;

@Service
public class GeminiService {

    @Value("${gemini.api.key}")
    private String apiKey;

    @Value("${gemini.api.url}")
    private String apiUrl;

    private final RestTemplate restTemplate = new RestTemplate();

    public String generateText(String prompt) {
        Map<String, Object> content = Map.of(
            "contents", List.of(Map.of(
                "parts", List.of(Map.of("text", prompt))
            ))
        );

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.setBearerAuth(apiKey);

        HttpEntity<Map<String, Object>> request = new HttpEntity<>(content, headers);

        ResponseEntity<Map> response = restTemplate.exchange(
                apiUrl, HttpMethod.POST, request, Map.class);

        if (response.getBody() != null) {
            try {
                Map candidate = ((List<Map>) response.getBody().get("candidates")).get(0);
                Map contentMap = (Map) candidate.get("content");
                List<Map> parts = (List<Map>) contentMap.get("parts");
                return (String) parts.get(0).get("text");
            } catch (Exception e) {
                return "Error parsing Gemini response: " + e.getMessage();
            }
        }
        return "No response from Gemini.";
    }
}
