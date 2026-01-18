package com.example.skilllaunch.dto;

import lombok.Data;
import lombok.AllArgsConstructor;

public class AuthDtos {

    @Data
    public static class AuthRequest {
        private String email;
        private String password;
    }

    @Data
    @AllArgsConstructor
    public static class AuthResponse {
        private String token;
        private String role;
        private String name;
        private String email;
        private Long userId;
    }
}
