package com.milcom.config;

import com.milcom.model.Role;
import com.milcom.model.User;
import com.milcom.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

/**
 * Seeds a default admin user on first startup if none exists.
 * Default credentials: admin / Admin@123
 *
 * IMPORTANT: Change these credentials in production!
 */
@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        // Only create if no admin exists
        if (!userRepository.existsByUsername("admin")) {
            User admin = User.builder()
                    .username("admin")
                    .email("admin@milcom.mil")
                    .password(passwordEncoder.encode("Admin@123"))
                    .role(Role.ADMIN)
                    .unit("HQ")
                    .build();
            userRepository.save(admin);
            log.info("✅ Default admin user created: admin / Admin@123");
        }

        // Seed a demo officer
        if (!userRepository.existsByUsername("officer1")) {
            User officer = User.builder()
                    .username("officer1")
                    .email("officer1@milcom.mil")
                    .password(passwordEncoder.encode("Officer@123"))
                    .role(Role.OFFICER)
                    .unit("Alpha-7")
                    .build();
            userRepository.save(officer);
            log.info("✅ Demo officer created: officer1 / Officer@123");
        }

        // Seed a demo soldier
        if (!userRepository.existsByUsername("soldier1")) {
            User soldier = User.builder()
                    .username("soldier1")
                    .email("soldier1@milcom.mil")
                    .password(passwordEncoder.encode("Soldier@123"))
                    .role(Role.SOLDIER)
                    .unit("Alpha-7")
                    .build();
            userRepository.save(soldier);
            log.info("✅ Demo soldier created: soldier1 / Soldier@123");
        }
    }
}
