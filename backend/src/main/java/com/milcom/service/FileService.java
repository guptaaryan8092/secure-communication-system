package com.milcom.service;

import com.milcom.dto.FileDTO;
import com.milcom.model.FileAttachment;
import com.milcom.model.User;
import com.milcom.repository.FileAttachmentRepository;
import com.milcom.repository.UserRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

/**
 * Handles file upload and download operations.
 * Files are stored on the server filesystem with UUID-based names.
 */
@Service
@Slf4j
public class FileService {

    @Value("${app.file.upload-dir}")
    private String uploadDir;

    private final FileAttachmentRepository fileAttachmentRepository;
    private final UserRepository userRepository;

    public FileService(FileAttachmentRepository fileAttachmentRepository,
                       UserRepository userRepository) {
        this.fileAttachmentRepository = fileAttachmentRepository;
        this.userRepository = userRepository;
    }

    /**
     * Upload a file to the server filesystem.
     * Only allows PDF and image files for security.
     */
    public FileDTO uploadFile(MultipartFile file, String uploaderUsername) throws IOException {
        // Validate file type
        String contentType = file.getContentType();
        if (contentType == null || (!contentType.startsWith("image/") && !contentType.equals("application/pdf"))) {
            throw new IllegalArgumentException("Only PDF and image files are allowed");
        }

        User uploader = userRepository.findByUsername(uploaderUsername)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Create upload directory structure
        Path uploadPath = Paths.get(uploadDir);
        if (!Files.exists(uploadPath)) {
            Files.createDirectories(uploadPath);
        }

        // Generate a UUID-based filename to prevent path traversal attacks
        String originalFilename = file.getOriginalFilename();
        String extension = (originalFilename != null && originalFilename.contains("."))
                ? originalFilename.substring(originalFilename.lastIndexOf("."))
                : "";
        String storedFilename = UUID.randomUUID() + extension;

        // Write file bytes to disk
        Path filePath = uploadPath.resolve(storedFilename);
        Files.copy(file.getInputStream(), filePath);

        // Persist metadata
        FileAttachment attachment = FileAttachment.builder()
                .filename(storedFilename)
                .originalName(originalFilename)
                .filePath(filePath.toAbsolutePath().toString())
                .fileType(contentType)
                .fileSize(file.getSize())
                .uploader(uploader)
                .build();

        FileAttachment saved = fileAttachmentRepository.save(attachment);
        log.info("File uploaded: {} by {}", originalFilename, uploaderUsername);

        return mapToDTO(saved);
    }

    /**
     * Return a Spring Resource for file download.
     * Validates that the file still exists on disk.
     */
    public Resource downloadFile(Long id) throws IOException {
        FileAttachment attachment = fileAttachmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("File not found with id: " + id));

        Path filePath = Paths.get(attachment.getFilePath());
        Resource resource = new UrlResource(filePath.toUri());

        if (!resource.exists() || !resource.isReadable()) {
            throw new RuntimeException("File is not accessible: " + attachment.getOriginalName());
        }
        return resource;
    }

    public FileAttachment findById(Long id) {
        return fileAttachmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("File not found"));
    }

    /** Get all uploaded files (admin view) */
    public List<FileDTO> getAllFiles() {
        return fileAttachmentRepository.findAll()
                .stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    private FileDTO mapToDTO(FileAttachment a) {
        return FileDTO.builder()
                .id(a.getId())
                .originalName(a.getOriginalName())
                .fileType(a.getFileType())
                .fileSize(a.getFileSize())
                .uploadedBy(a.getUploader().getUsername())
                .uploadedAt(a.getUploadedAt())
                .downloadUrl("/api/files/download/" + a.getId())
                .build();
    }
}
