package com.milcom.dto;

import com.milcom.model.MessageType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Data;

/** DTO for sending a new message */
@Data
public class SendMessageRequest {

    @NotBlank(message = "Message content cannot be empty")
    @Size(max = 5000, message = "Message too long (max 5000 chars)")
    private String content;

    /** Receiver user ID — null for BROADCAST messages */
    private Long receiverId;

    @NotNull(message = "Message type is required")
    private MessageType messageType;
}
