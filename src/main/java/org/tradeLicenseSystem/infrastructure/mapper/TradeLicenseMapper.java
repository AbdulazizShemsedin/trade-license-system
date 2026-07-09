package org.tradeLicenseSystem.infrastructure.mapper;

import org.tradeLicenseSystem.domain.model.TradeLicense;
import org.tradeLicenseSystem.infrastructure.entity.TradeLicenseEntity;

/**
 * Maps between domain model (TradeLicense) and JPA entity (TradeLicenseEntity).
 * No payment fields — clean domain-infrastructure boundary.
 */
public class TradeLicenseMapper {

    public static TradeLicenseEntity toEntity(TradeLicense domain) {
        if (domain == null) return null;
        TradeLicenseEntity entity = new TradeLicenseEntity();
        entity.setId(domain.getId());
        entity.setApplicantId(domain.getApplicantId());
        entity.setBusinessName(domain.getBusinessName());
        entity.setBusinessAddress(domain.getBusinessAddress());
        entity.setContactEmail(domain.getContactEmail());
        entity.setContactPhone(domain.getContactPhone());
        entity.setLicenseType(domain.getLicenseType());
        entity.setStatus(domain.getStatus());
        entity.setDocumentNames(domain.getDocumentNames());
        entity.setReviewedBy(domain.getReviewedBy());
        entity.setReviewerNotes(domain.getReviewerNotes());
        entity.setApprovedBy(domain.getApprovedBy());
        entity.setRejectionReason(domain.getRejectionReason());
        entity.setCertificateNumber(domain.getCertificateNumber());
        entity.setCreatedAt(domain.getCreatedAt());
        entity.setUpdatedAt(domain.getUpdatedAt());
        entity.setSubmittedAt(domain.getSubmittedAt());
        entity.setReviewedAt(domain.getReviewedAt());
        entity.setDecidedAt(domain.getDecidedAt());
        return entity;
    }

    public static TradeLicense toDomain(TradeLicenseEntity entity) {
        if (entity == null) return null;
        TradeLicense domain = new TradeLicense();
        domain.setId(entity.getId());
        domain.setApplicantId(entity.getApplicantId());
        domain.setBusinessName(entity.getBusinessName());
        domain.setBusinessAddress(entity.getBusinessAddress());
        domain.setContactEmail(entity.getContactEmail());
        domain.setContactPhone(entity.getContactPhone());
        domain.setLicenseType(entity.getLicenseType());
        domain.setStatus(entity.getStatus());
        domain.setDocumentNames(entity.getDocumentNames());
        domain.setReviewedBy(entity.getReviewedBy());
        domain.setReviewerNotes(entity.getReviewerNotes());
        domain.setApprovedBy(entity.getApprovedBy());
        domain.setRejectionReason(entity.getRejectionReason());
        domain.setCertificateNumber(entity.getCertificateNumber());
        domain.setCreatedAt(entity.getCreatedAt());
        domain.setUpdatedAt(entity.getUpdatedAt());
        domain.setSubmittedAt(entity.getSubmittedAt());
        domain.setReviewedAt(entity.getReviewedAt());
        domain.setDecidedAt(entity.getDecidedAt());
        return domain;
    }
}