package org.tradeLicenseSystem.application.query;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.tradeLicenseSystem.domain.model.TradeLicense;
import org.tradeLicenseSystem.domain.model.TradeLicenseStatus;
import org.tradeLicenseSystem.domain.repository.TradeLicenseRepository;
import org.tradeLicenseSystem.infrastructure.entity.AuditLogEntity;
import org.tradeLicenseSystem.infrastructure.repository.AuditLogRepository;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Query service — read-only operations. Separated from commands per CQRS.
 */
@Service
@Transactional(readOnly = true)
public class TradeLicenseQueryService {

    private final TradeLicenseRepository repository;
    private final AuditLogRepository auditLogRepository;

    public TradeLicenseQueryService(TradeLicenseRepository repository,
                                     AuditLogRepository auditLogRepository) {
        this.repository = repository;
        this.auditLogRepository = auditLogRepository;
    }

    @PreAuthorize("hasRole('APPLICANT')")
    public List<TradeLicense> getMyApplications(Long applicantId) {
        return repository.findByApplicantId(applicantId);
    }

    @PreAuthorize("hasRole('REVIEWER')")
    public List<TradeLicense> getPendingReview() {
        return repository.findByStatus(TradeLicenseStatus.SUBMITTED);
    }

    @PreAuthorize("hasRole('APPROVER')")
    public List<TradeLicense> getPendingApproval() {
        return repository.findByStatus(TradeLicenseStatus.UNDER_REVIEW);
    }

    /**
     * Get a single license by ID — role-aware access:
     * - APPLICANT: can only see own applications
     * - REVIEWER/APPROVER: can see any application
     */
    public TradeLicense getById(Long id, Long requestingUserId, String role) {
        TradeLicense license = repository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("License not found with ID: " + id));

        if ("APPLICANT".equals(role) && !license.getApplicantId().equals(requestingUserId)) {
            throw new SecurityException("Access denied: You can only view your own applications.");
        }

        return license;
    }

    public List<AuditLogEntity> getAuditLog(Long licenseId) {
        return auditLogRepository.findByLicenseIdOrderByTimestampDesc(licenseId);
    }

    public Map<String, Long> getDashboardStats() {
        Map<String, Long> stats = new HashMap<>();
        for (TradeLicenseStatus status : TradeLicenseStatus.values()) {
            stats.put(status.name(), repository.countByStatus(status));
        }
        return stats;
    }

    public List<TradeLicense> getAllApplications() {
        return repository.findAll();
    }
}
