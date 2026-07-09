package org.tradeLicenseSystem.presentation.dto;

import org.tradeLicenseSystem.domain.model.LicenseType;
import org.tradeLicenseSystem.domain.model.TradeLicense;
import org.tradeLicenseSystem.domain.model.TradeLicenseStatus;

import java.time.LocalDateTime;
import java.util.List;

public record LicenseResponse(
        Long id,
        Long applicantId,
        String businessName,
        String businessAddress,
        String contactEmail,
        String contactPhone,
        LicenseType licenseType,
        TradeLicenseStatus status,
        List<String> documentNames,
        Long reviewedBy,
        String reviewerNotes,
        Long approvedBy,
        String rejectionReason,
        String certificateNumber,
        LocalDateTime createdAt,
        LocalDateTime updatedAt,
        LocalDateTime submittedAt,
        LocalDateTime reviewedAt,
        LocalDateTime decidedAt
) {
    public static LicenseResponse fromDomain(TradeLicense license) {
        return new LicenseResponse(
                license.getId(),
                license.getApplicantId(),
                license.getBusinessName(),
                license.getBusinessAddress(),
                license.getContactEmail(),
                license.getContactPhone(),
                license.getLicenseType(),
                license.getStatus(),
                license.getDocumentNames(),
                license.getReviewedBy(),
                license.getReviewerNotes(),
                license.getApprovedBy(),
                license.getRejectionReason(),
                license.getCertificateNumber(),
                license.getCreatedAt(),
                license.getUpdatedAt(),
                license.getSubmittedAt(),
                license.getReviewedAt(),
                license.getDecidedAt()
        );
    }
}
