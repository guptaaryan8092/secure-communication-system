package com.milcom.service;

import com.milcom.dto.AuthRequest;
import com.milcom.dto.AuthResponse;
import com.milcom.dto.RegisterRequest;
import com.milcom.model.User;
import com.milcom.repository.UserRepository;
import com.milcom.security.CustomUserDetailsService;
import com.milcom.security.JwtTokenProvider;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Handles user registration and login logic.
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider jwtTokenProvider;
    private final AuthenticationManager authenticationManager;
    private final CustomUserDetailsService userDetailsService;

    /**
     * Register a new user.
     * Validates uniqueness of username/email, hashes password, saves user, returns JWT.
     */
    @Transactional
    public AuthResponse register(RegisterRequest request) {
        // Check for conflicts
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new IllegalArgumentException("Username already taken: " + request.getUsername());
        }
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new IllegalArgumentException("Email already in use: " + request.getEmail());
        }

        // Build and save user with BCrypt-hashed password
        User user = User.builder()
                .username(request.getUsername())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(request.getRole())
                .unit(request.getUnit())
                .build();

        User saved = userRepository.save(user);
        log.info("New user registered: {} with role {}", saved.getUsername(), saved.getRole());

        // Issue a JWT token immediately
        UserDetails userDetails = userDetailsService.loadUserByUsername(saved.getUsername());
        String token = jwtTokenProvider.generateToken(userDetails);

        return new AuthResponse(token, saved.getUsername(), saved.getRole().name(),
                saved.getId(), saved.getUnit());
    }

    /**
     * Authenticate an existing user and return a JWT token.
     * Spring Security's AuthenticationManager handles password verification.
     */
    public AuthResponse login(AuthRequest request) {
        // This throws AuthenticationException on failure
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getUsername(), request.getPassword())
        );

        User user = userRepository.findByUsername(request.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));

        UserDetails userDetails = userDetailsService.loadUserByUsername(user.getUsername());
        String token = jwtTokenProvider.generateToken(userDetails);

        log.info("User logged in: {}", user.getUsername());
        return new AuthResponse(token, user.getUsername(), user.getRole().name(),
                user.getId(), user.getUnit());
    }
}
