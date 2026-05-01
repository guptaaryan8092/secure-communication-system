package com.milcom.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/** DTO returned after successful login or registration */
@Data
@AllArgsConstructor
@NoArgsConstructor
public class AuthResponse {
    private String token;
    private String tokenType = "Bearer";
    private String username;
    private String role;
    private Long userId;
    private String unit;

    public AuthResponse(String token, String username, String role, Long userId, String unit) {
        this.token = token;
        this.username = username;
        this.role = role;
        this.userId = userId;
        this.unit = unit;
    }
}
