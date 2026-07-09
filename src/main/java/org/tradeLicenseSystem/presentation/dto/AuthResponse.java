package org.tradeLicenseSystem.presentation.dto;

public record AuthResponse(
        String token,
        String username,
        String fullName,
        String role,
        Long userId
) {}
