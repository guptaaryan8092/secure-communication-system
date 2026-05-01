package com.milcom.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.messaging.simp.config.MessageBrokerRegistry;
import org.springframework.web.socket.config.annotation.EnableWebSocketMessageBroker;
import org.springframework.web.socket.config.annotation.StompEndpointRegistry;
import org.springframework.web.socket.config.annotation.WebSocketMessageBrokerConfigurer;

/**
 * WebSocket configuration using STOMP protocol over SockJS.
 *
 * Broker destinations:
 *   /topic/**  — public broadcasts (subscribed by all)
 *   /queue/**  — user-specific queues
 *   /user/**   — user destination prefix for private messages
 *
 * Application prefix:
 *   /app/**    — routes to @MessageMapping controller methods
 */
@Configuration
@EnableWebSocketMessageBroker
public class WebSocketConfig implements WebSocketMessageBrokerConfigurer {

    @Override
    public void configureMessageBroker(MessageBrokerRegistry registry) {
        // In-memory broker for topic and queue channels
        registry.enableSimpleBroker("/topic", "/queue");
        // Prefix for messages bound for @MessageMapping methods
        registry.setApplicationDestinationPrefixes("/app");
        // Prefix for user-specific destinations
        registry.setUserDestinationPrefix("/user");
    }

    @Override
    public void registerStompEndpoints(StompEndpointRegistry registry) {
        // Endpoint WITH SockJS fallback (for browsers that don't support native WS)
        registry.addEndpoint("/ws")
                .setAllowedOriginPatterns("*")
                .withSockJS();

        // Native WebSocket endpoint (no SockJS) — used by @stomp/stompjs brokerURL
        // This is what the React frontend connects to with ws://localhost:8080/ws-native
        registry.addEndpoint("/ws-native")
                .setAllowedOriginPatterns("*");
    }
}
