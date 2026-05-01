package com.milcom.dto;

import lombok.Builder;
import lombok.Data;
import java.time.LocalDateTime;

/** DTO for transferring user data to the frontend (no password exposed) */
@Data
@Builder
public class UserDTO {
    private Long id;
    private String username;
    private String email;
    private String role;
    private String unit;
    private LocalDateTime createdAt;
}
