package com.milcom.controller;

import com.milcom.dto.UserDTO;
import com.milcom.model.Role;
import com.milcom.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * REST controller for user management.
 */
@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    /** GET /api/users — Get all users (ADMIN only) */
    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<UserDTO>> getAllUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }

    /** GET /api/users/me — Get current user's profile */
    @GetMapping("/me")
    public ResponseEntity<UserDTO> getCurrentUser(@AuthenticationPrincipal UserDetails userDetails) {
        UserDTO dto = userService.getUserByUsername(userDetails.getUsername());
        return ResponseEntity.ok(dto);
    }

    /** GET /api/users/role/{role} — Get users by role */
    @GetMapping("/role/{role}")
    public ResponseEntity<List<UserDTO>> getUsersByRole(@PathVariable String role) {
        try {
            Role userRole = Role.valueOf(role.toUpperCase());
            return ResponseEntity.ok(userService.getUsersByRole(userRole));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    /** GET /api/users/stats — System statistics for admin */
    @GetMapping("/stats")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> getStats() {
        long total = userService.getUserCount();
        long admins = userService.getUsersByRole(Role.ADMIN).size();
        long officers = userService.getUsersByRole(Role.OFFICER).size();
        long soldiers = userService.getUsersByRole(Role.SOLDIER).size();
        return ResponseEntity.ok(Map.of(
                "total", total,
                "admins", admins,
                "officers", officers,
                "soldiers", soldiers
        ));
    }
}
