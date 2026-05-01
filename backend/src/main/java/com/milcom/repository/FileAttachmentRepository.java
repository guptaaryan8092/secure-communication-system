package com.milcom.repository;

import com.milcom.model.FileAttachment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Repository for file attachment CRUD operations.
 */
@Repository
public interface FileAttachmentRepository extends JpaRepository<FileAttachment, Long> {

    /** Get all files uploaded by a specific user */
    List<FileAttachment> findByUploaderIdOrderByUploadedAtDesc(Long uploaderId);
}
