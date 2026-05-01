package com.milcom.model;

/** Roles available in the MilCom system */
public enum Role {
    ADMIN,   // Full system access — broadcast, user management
    OFFICER, // Can message assigned soldiers, view unit
    SOLDIER  // Receives messages, view-only dashboard
}
