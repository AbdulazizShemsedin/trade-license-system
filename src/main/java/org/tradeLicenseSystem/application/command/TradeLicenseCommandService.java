package org.tradeLicenseSystem.application.command;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.tradeLicenseSystem.domain.factory.TradeLicenseFactory;
import org.tradeLicenseSystem.domain.model.LicenseType;
import org.tradeLicenseSystem.domain.model.TradeLicense;
import org.tradeLicenseSystem.domain.model.TradeLicenseStatus;
import org.tradeLicenseSystem.domain.repository.TradeLicenseRepository;
import org.tradeLicenseSystem.infrastructure.entity.AuditLogEntity;
import org.tradeLicenseSystem.infrastructure.repository.AuditLogRepository;

import java.util.List;

/**
 * Command service — handles all state-mutating operations.
 * Enforces RBAC via @PreAuthorize and domain-level state transition guards.
 */
@Service
@Transactional
public class TradeLicenseCommandService {

    private final TradeLicenseRepository repository;
    private final TradeLicenseFactory factory;
    private final AuditLogRepository auditLogRepository;

    public TradeLicenseCommandService(TradeLicenseRepository repository,
                                       TradeLicenseFactory factory,
                                       AuditLogRepository auditLogRepository) {
        this.repository = repository;
        this.factory = factory;
        this.auditLogRepository = auditLogRepository;
    }

    @PreAuthorize("hasRole('APPLICANT')")
    public TradeLicense createDraft(Long applicantId, String businessName, String businessAddress,
                                     String contactEmail, String contactPhone,
                                     LicenseType licenseType, List<String> documentNames) {
        TradeLicense license = factory.createDraft(applicantId, businessName, businessAddress,
                contactEmail, contactPhone, licenseType, documentNames);
        TradeLicense saved = repository.save(license);
        logAudit(saved.getId(), "CREATED", "System", applicantId,
                "Draft application created", null, "DRAFT");
        return saved;
    }

    @PreAuthorize("hasRole('APPLICANT')")
    public TradeLicense updateDraft(Long licenseId, Long applicantId, String businessName,
                                     String businessAddress, String contactEmail, String contactPhone,
                                     LicenseType licenseType, List<String> documentNames) {
        TradeLicense license = findOrThrow(licenseId);
        if (!license.getApplicantId().equals(applicantId)) {
            throw new SecurityException("You can only edit your own applications.");
        }
        license.updateDraft(businessName, businessAddress, contactEmail, contactPhone,
                licenseType, documentNames);
        return repository.save(license);
    }

    @PreAuthorize("hasRole('APPLICANT')")
    public TradeLicense submitApplication(Long licenseId, Long applicantId) {
        TradeLicense license = findOrThrow(licenseId);
        String prevStatus = license.getStatus().name();
        license.submit(applicantId);
        TradeLicense saved = repository.save(license);
        logAudit(saved.getId(), "SUBMITTED", "Applicant", applicantId,
                "Application submitted for review", prevStatus, "SUBMITTED");
        return saved;
    }

    @PreAuthorize("hasRole('REVIEWER')")
    public TradeLicense startReview(Long licenseId, Long reviewerId, String reviewerName) {
        TradeLicense license = findOrThrow(licenseId);
        String prevStatus = license.getStatus().name();
        license.startReview(reviewerId);
        TradeLicense saved = repository.save(license);
        logAudit(saved.getId(), "REVIEW_STARTED", reviewerName, reviewerId,
                "Application claimed for review", prevStatus, "UNDER_REVIEW");
        return saved;
    }

    @PreAuthorize("hasRole('APPROVER')")
    public TradeLicense approveApplication(Long licenseId, Long approverId,
                                            String approverName, String notes) {
        TradeLicense license = findOrThrow(licenseId);
        String prevStatus = license.getStatus().name();
        license.approve(approverId, notes);
        TradeLicense saved = repository.save(license);
        logAudit(saved.getId(), "APPROVED", approverName, approverId,
                "License approved — Certificate: " + saved.getCertificateNumber(),
                prevStatus, "APPROVED");
        return saved;
    }

    @PreAuthorize("hasRole('APPROVER')")
    public TradeLicense rejectApplication(Long licenseId, Long approverId,
                                           String approverName, String reason) {
        TradeLicense license = findOrThrow(licenseId);
        String prevStatus = license.getStatus().name();
        license.reject(approverId, reason);
        TradeLicense saved = repository.save(license);
        logAudit(saved.getId(), "REJECTED", approverName, approverId,
                "Rejected: " + reason, prevStatus, "REJECTED");
        return saved;
    }

    private TradeLicense findOrThrow(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("License not found with ID: " + id));
    }

    private void logAudit(Long licenseId, String action, String performedBy,
                           Long userId, String details, String prev, String next) {
        AuditLogEntity log = new AuditLogEntity();
        log.setLicenseId(licenseId);
        log.setAction(action);
        log.setPerformedBy(performedBy);
        log.setPerformedByUserId(userId);
        log.setDetails(details);
        log.setPreviousStatus(prev);
        log.setNewStatus(next);
        auditLogRepository.save(log);
    }
}