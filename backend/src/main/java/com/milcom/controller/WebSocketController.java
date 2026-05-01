package com.milcom.controller;

import com.milcom.dto.SendMessageRequest;
import com.milcom.dto.WebSocketMessageDTO;
import com.milcom.model.Message;
import com.milcom.model.User;
import com.milcom.repository.MessageRepository;
import com.milcom.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;

import java.security.Principal;
import java.time.LocalDateTime;

/**
 * WebSocket controller handling real-time STOMP messages.
 *
 * Client sends to:   /app/chat.send
 * Broadcast goes to: /topic/broadcast
 * Private goes to:   /user/{username}/queue/messages
 */
@Controller
@RequiredArgsConstructor
@Slf4j
public class WebSocketController {

    private final SimpMessagingTemplate messagingTemplate;
    private final MessageRepository messageRepository;
    private final UserRepository userRepository;

    /**
     * Handle an incoming WebSocket message from the client.
     * Routes to the appropriate channel based on message type.
     */
    @MessageMapping("/chat.send")
    public void handleMessage(@Payload SendMessageRequest request, Principal principal) {
        if (principal == null) {
            log.warn("Unauthenticated WebSocket message attempt");
            return;
        }

        String senderUsername = principal.getName();
        User sender = userRepository.findByUsername(senderUsername).orElse(null);
        if (sender == null) return;

        User receiver = null;
        if (request.getReceiverId() != null) {
            receiver = userRepository.findById(request.getReceiverId()).orElse(null);
        }

        // Persist to database
        Message message = Message.builder()
                .sender(sender)
                .receiver(receiver)
                .content(request.getContent())
                .messageType(request.getMessageType())
                .build();
        Message saved = messageRepository.save(message);

        // Build the DTO to broadcast
        WebSocketMessageDTO dto = WebSocketMessageDTO.builder()
                .id(saved.getId())
                .senderId(sender.getId())
                .senderUsername(sender.getUsername())
                .receiverId(receiver != null ? receiver.getId() : null)
                .content(saved.getContent())
                .messageType(saved.getMessageType().name())
                .timestamp(LocalDateTime.now())
                .build();

        // Route based on message type
        switch (request.getMessageType()) {
            case BROADCAST:
                // Send to all subscribers of the broadcast topic
                messagingTemplate.convertAndSend("/topic/broadcast", dto);
                log.info("Broadcast from {}: {}", senderUsername, dto.getContent());
                break;

            case PRIVATE:
                if (receiver != null) {
                    // Send to receiver's private queue
                    messagingTemplate.convertAndSendToUser(
                            receiver.getUsername(), "/queue/messages", dto);
                    // Echo back to sender too
                    messagingTemplate.convertAndSendToUser(
                            senderUsername, "/queue/messages", dto);
                }
                break;

            case GROUP:
                // Send to the group/unit topic
                String unit = sender.getUnit() != null ? sender.getUnit() : "general";
                messagingTemplate.convertAndSend("/topic/group/" + unit, dto);
                break;
        }
    }
}
