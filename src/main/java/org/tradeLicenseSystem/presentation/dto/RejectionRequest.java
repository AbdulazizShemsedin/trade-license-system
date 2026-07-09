package org.tradeLicenseSystem.presentation.dto;

import jakarta.validation.constraints.NotBlank;

public record RejectionRequest(
        @NotBlank(message = "A rejection reason is required")
        String reason
) {}
