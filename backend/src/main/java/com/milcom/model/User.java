package com.milcom.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

/**
 * User entity — represents a system user (ADMIN, OFFICER, or SOLDIER).
 * Password is stored as a BCrypt hash.
 */
@Entity
@Table(name = "users")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** Unique login username */
    @Column(unique = true, nullable = false, length = 50)
    private String username;

    /** Unique email address */
    @Column(unique = true, nullable = false, length = 100)
    private String email;

    /** BCrypt-hashed password */
    @Column(nullable = false)
    private String password;

    /** Role determines dashboard access and messaging permissions */
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private Role role;

    /** Military unit identifier (e.g. "Alpha-7", "Bravo-3") */
    @Column(length = 100)
    private String unit;

    /** Account creation timestamp (auto-set on persist) */
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
    }
}
