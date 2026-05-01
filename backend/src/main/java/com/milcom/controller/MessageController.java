package com.milcom.controller;

import com.milcom.dto.MessageDTO;
import com.milcom.dto.SendMessageRequest;
import com.milcom.service.MessageService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

/**
 * REST controller for message operations.
 * All endpoints require JWT authentication.
 */
@RestController
@RequestMapping("/api/messages")
@RequiredArgsConstructor
public class MessageController {

    private final MessageService messageService;

    /** POST /api/messages/send — Send a new message */
    @PostMapping("/send")
    public ResponseEntity<?> sendMessage(
            @Valid @RequestBody SendMessageRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {
        try {
            MessageDTO dto = messageService.sendMessage(request, userDetails.getUsername());
            return ResponseEntity.ok(dto);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    /** GET /api/messages/get — Get all messages for the current user */
    @GetMapping("/get")
    public ResponseEntity<List<MessageDTO>> getMessages(
            @AuthenticationPrincipal UserDetails userDetails) {
        List<MessageDTO> messages = messageService.getMessagesForUser(userDetails.getUsername());
        return ResponseEntity.ok(messages);
    }

    /** GET /api/messages/conversation/{userId} — Get conversation with a specific user */
    @GetMapping("/conversation/{userId}")
    public ResponseEntity<List<MessageDTO>> getConversation(
            @PathVariable Long userId,
            @AuthenticationPrincipal UserDetails userDetails) {
        List<MessageDTO> messages = messageService.getConversation(userDetails.getUsername(), userId);
        return ResponseEntity.ok(messages);
    }
}
