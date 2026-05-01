package com.milcom.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

/**
 * DTO used for real-time WebSocket message delivery.
 * This is what gets pushed to STOMP subscribers.
 */
@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class WebSocketMessageDTO {
    private Long id;
    private Long senderId;
    private String senderUsername;
    private Long receiverId;
    private String content;
    private String messageType; // PRIVATE | GROUP | BROADCAST
    private LocalDateTime timestamp;
}
