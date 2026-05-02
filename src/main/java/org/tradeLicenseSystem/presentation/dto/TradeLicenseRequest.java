package org.tradeLicenseSystem.presentation.dto;

import org.tradeLicenseSystem.domain.model.LicenseType;
import java.util.List;

public record TradeLicenseRequest(
        String applicantName,
        List<String> documents,
        LicenseType licenseType
) {}