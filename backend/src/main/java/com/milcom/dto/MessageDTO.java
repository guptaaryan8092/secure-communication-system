package com.milcom.dto;

import lombok.Builder;
import lombok.Data;
import java.time.LocalDateTime;

/** DTO for message data transferred to frontend */
@Data
@Builder
public class MessageDTO {
    private Long id;
    private Long senderId;
    private String senderUsername;
    private Long receiverId;
    private String receiverUsername;
    private String content;
    private String messageType;
    private boolean isRead;
    private LocalDateTime timestamp;
}
