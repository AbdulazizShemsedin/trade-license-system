package org.tradeLicenseSystem.infrastructure.storage;

import org.springframework.web.multipart.MultipartFile;

/**
 * Decoupled storage interface — swap LocalStorageService for S3StorageService in production.
 */
public interface StorageService {

    /**
     * Stores a file and returns its stored filename (UUID-based to avoid collisions).
     */
    String store(MultipartFile file);

    /**
     * Loads file content as bytes by stored filename.
     */
    byte[] load(String filename);

    /**
     * Deletes a stored file.
     */
    void delete(String filename);

    /**
     * Initializes the storage location (e.g., creates upload directory).
     */
    void init();
}
