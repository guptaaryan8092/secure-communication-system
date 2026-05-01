package com.milcom.repository;

import com.milcom.model.Role;
import com.milcom.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * Repository for User CRUD and lookup operations.
 */
@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByUsername(String username);

    Optional<User> findByEmail(String email);

    boolean existsByUsername(String username);

    boolean existsByEmail(String email);

    /** Fetch all users with a specific role */
    List<User> findByRole(Role role);

    /** Find all users in the same unit */
    List<User> findByUnit(String unit);
}
