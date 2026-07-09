package org.tradeLicenseSystem.presentation.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import org.tradeLicenseSystem.domain.model.LicenseType;

import java.util.List;

public record CreateLicenseRequest(
        @NotBlank(message = "Business name is required")
        String businessName,

        @NotBlank(message = "Business address is required")
        String businessAddress,

        @NotBlank(message = "Contact email is required")
        @Email(message = "Invalid email format")
        String contactEmail,

        @NotBlank(message = "Contact phone is required")
        String contactPhone,

        @NotNull(message = "License type is required")
        LicenseType licenseType,

        List<String> documentNames
) {}
