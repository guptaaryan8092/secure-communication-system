package com.milcom.repository;

import com.milcom.model.Message;
import com.milcom.model.MessageType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Repository for Message operations including conversation and broadcast queries.
 */
@Repository
public interface MessageRepository extends JpaRepository<Message, Long> {

    /**
     * Retrieve all messages relevant to a user:
     * - Broadcasts (no receiver)
     * - Messages where user is sender or receiver
     */
    @Query("SELECT m FROM Message m LEFT JOIN FETCH m.sender LEFT JOIN FETCH m.receiver " +
           "WHERE m.messageType = 'BROADCAST' " +
           "OR m.receiver.id = :userId " +
           "OR m.sender.id = :userId " +
           "ORDER BY m.timestamp DESC")
    List<Message> findAllMessagesForUser(@Param("userId") Long userId);

    /**
     * Retrieve full two-way conversation between two users, ordered by time.
     */
    @Query("SELECT m FROM Message m LEFT JOIN FETCH m.sender LEFT JOIN FETCH m.receiver " +
           "WHERE (m.sender.id = :user1 AND m.receiver.id = :user2) " +
           "OR (m.sender.id = :user2 AND m.receiver.id = :user1) " +
           "ORDER BY m.timestamp ASC")
    List<Message> findConversation(@Param("user1") Long user1, @Param("user2") Long user2);

    /** All broadcast messages, newest first */
    List<Message> findByMessageTypeOrderByTimestampDesc(MessageType messageType);

    /** Messages sent by a specific user */
    List<Message> findBySenderIdOrderByTimestampDesc(Long senderId);
}
