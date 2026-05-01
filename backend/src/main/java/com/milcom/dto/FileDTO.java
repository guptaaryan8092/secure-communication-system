package com.milcom.dto;

import lombok.Builder;
import lombok.Data;
import java.time.LocalDateTime;

/** DTO for file attachment metadata (no file bytes) */
@Data
@Builder
public class FileDTO {
    private Long id;
    private String originalName;
    private String fileType;
    private Long fileSize;
    private String uploadedBy;
    private LocalDateTime uploadedAt;
    /** Download URL for convenience */
    private String downloadUrl;
}
