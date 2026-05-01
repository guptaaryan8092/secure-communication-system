package com.milcom.service;

import com.milcom.dto.MessageDTO;
import com.milcom.dto.SendMessageRequest;
import com.milcom.model.Message;
import com.milcom.model.User;
import com.milcom.repository.MessageRepository;
import com.milcom.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Service for sending and retrieving messages.
 * Supports PRIVATE, GROUP, and BROADCAST message types.
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class MessageService {

    private final MessageRepository messageRepository;
    private final UserRepository userRepository;

    /**
     * Persist a new message.
     * For BROADCAST, receiverId should be null.
     */
    @Transactional
    public MessageDTO sendMessage(SendMessageRequest request, String senderUsername) {
        User sender = userRepository.findByUsername(senderUsername)
                .orElseThrow(() -> new RuntimeException("Sender not found"));

        User receiver = null;
        if (request.getReceiverId() != null) {
            receiver = userRepository.findById(request.getReceiverId())
                    .orElseThrow(() -> new RuntimeException("Receiver not found: " + request.getReceiverId()));
        }

        // Basic XSS sanitization — strip HTML tags from content
        String sanitizedContent = sanitizeContent(request.getContent());

        Message message = Message.builder()
                .sender(sender)
                .receiver(receiver)
                .content(sanitizedContent)
                .messageType(request.getMessageType())
                .build();

        Message saved = messageRepository.save(message);
        log.info("Message sent: {} -> {} [{}]", sender.getUsername(),
                receiver != null ? receiver.getUsername() : "ALL", request.getMessageType());

        return mapToDTO(saved);
    }

    /** Get all messages relevant to the current user */
    public List<MessageDTO> getMessagesForUser(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return messageRepository.findAllMessagesForUser(user.getId())
                .stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    /** Get full two-way conversation between current user and another */
    public List<MessageDTO> getConversation(String username, Long otherUserId) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return messageRepository.findConversation(user.getId(), otherUserId)
                .stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    /** Strip HTML/script tags for XSS protection */
    private String sanitizeContent(String content) {
        if (content == null) return "";
        return content.replaceAll("<[^>]*>", "").trim();
    }

    private MessageDTO mapToDTO(Message message) {
        return MessageDTO.builder()
                .id(message.getId())
                .senderId(message.getSender().getId())
                .senderUsername(message.getSender().getUsername())
                .receiverId(message.getReceiver() != null ? message.getReceiver().getId() : null)
                .receiverUsername(message.getReceiver() != null ? message.getReceiver().getUsername() : null)
                .content(message.getContent())
                .messageType(message.getMessageType().name())
                .isRead(message.isRead())
                .timestamp(message.getTimestamp())
                .build();
    }
}
