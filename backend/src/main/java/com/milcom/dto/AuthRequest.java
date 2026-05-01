package com.milcom.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

/** DTO for login requests */
@Data
public class AuthRequest {

    @NotBlank(message = "Username is required")
    private String username;

    @NotBlank(message = "Password is required")
    private String password;
}
