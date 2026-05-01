package com.milcom.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

/**
 * FileAttachment entity — tracks uploaded files.
 * Actual file bytes are stored on the server filesystem.
 */
@Entity
@Table(name = "file_attachments")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class FileAttachment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** UUID-based stored filename on disk */
    @Column(nullable = false)
    private String filename;

    /** Original filename as uploaded by the user */
    @Column(name = "original_name", nullable = false)
    private String originalName;

    /** Absolute path to the file on the server */
    @Column(name = "file_path", nullable = false, length = 500)
    private String filePath;

    /** MIME type (e.g. application/pdf, image/png) */
    @Column(name = "file_type", length = 100)
    private String fileType;

    /** File size in bytes */
    @Column(name = "file_size")
    private Long fileSize;

    /** User who uploaded the file */
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "uploader_id", nullable = false)
    private User uploader;

    /** Upload timestamp (auto-set) */
    @Column(name = "uploaded_at", updatable = false)
    private LocalDateTime uploadedAt;

    @PrePersist
    protected void onCreate() {
        this.uploadedAt = LocalDateTime.now();
    }
}
