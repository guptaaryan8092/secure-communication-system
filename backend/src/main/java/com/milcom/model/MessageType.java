package com.milcom.model;

/** Classifies the scope/type of a message */
public enum MessageType {
    PRIVATE,   // One-to-one message between two users
    GROUP,     // Message to a unit/group
    BROADCAST  // Admin message to all users
}
