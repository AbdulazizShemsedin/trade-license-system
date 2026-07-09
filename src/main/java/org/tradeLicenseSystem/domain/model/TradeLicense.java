package org.tradeLicenseSystem.domain.model;

import java.time.LocalDateTime;
import java.util.List;

/**
 * Trade License aggregate root.
 * Encapsulates domain business rules and enforces strict state transitions.
 * NO payment logic — workflow is purely: DRAFT -> SUBMITTED -> UNDER_REVIEW -> APPROVED/REJECTED
 */
public class TradeLicense {
    private Long id;
    private Long applicantId;
    private String businessName;
    private String businessAddress;
    private String contactEmail;
    private String contactPhone;
    private LicenseType licenseType;
    private TradeLicenseStatus status;
    private List<String> documentNames;

    // Review/Approval metadata
    private Long reviewedBy;
    private String reviewerNotes;
    private Long approvedBy;
    private String rejectionReason;
    private String certificateNumber;

    // Audit timestamps
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private LocalDateTime submittedAt;
    private LocalDateTime reviewedAt;
    private LocalDateTime decidedAt;

    public TradeLicense() {}

    // ─── State Transition Methods (Domain Logic) ───────────────────

    /**
     * DRAFT -> SUBMITTED
     * Only the owning applicant may submit their own draft.
     */
    public void submit(Long requestingUserId) {
        if (this.status != TradeLicenseStatus.DRAFT) {
            throw new IllegalStateException(
                "Only DRAFT applications can be submitted. Current status: " + this.status);
        }
        if (!this.applicantId.equals(requestingUserId)) {
            throw new SecurityException("Only the application owner can submit it.");
        }
        this.status = TradeLicenseStatus.SUBMITTED;
        this.submittedAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }

    /**
     * SUBMITTED -> UNDER_REVIEW
     * Reviewer claims the application for inspection.
     */
    public void startReview(Long reviewerId) {
        if (this.status != TradeLicenseStatus.SUBMITTED) {
            throw new IllegalStateException(
                "Only SUBMITTED applications can be moved to review. Current status: " + this.status);
        }
        this.reviewedBy = reviewerId;
        this.status = TradeLicenseStatus.UNDER_REVIEW;
        this.reviewedAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }

    /**
     * UNDER_REVIEW -> APPROVED
     * Approver issues final approval with a certificate number.
     */
    public void approve(Long approverId, String notes) {
        if (this.status != TradeLicenseStatus.UNDER_REVIEW) {
            throw new IllegalStateException(
                "Only UNDER_REVIEW applications can be approved. Current status: " + this.status);
        }
        this.approvedBy = approverId;
        this.reviewerNotes = notes;
        this.certificateNumber = generateCertificateNumber();
        this.status = TradeLicenseStatus.APPROVED;
        this.decidedAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }

    /**
     * UNDER_REVIEW -> REJECTED
     * Approver rejects with a mandatory reason.
     */
    public void reject(Long approverId, String reason) {
        if (this.status != TradeLicenseStatus.UNDER_REVIEW) {
            throw new IllegalStateException(
                "Only UNDER_REVIEW applications can be rejected. Current status: " + this.status);
        }
        if (reason == null || reason.isBlank()) {
            throw new IllegalArgumentException("A rejection reason is required.");
        }
        this.approvedBy = approverId;
        this.rejectionReason = reason;
        this.status = TradeLicenseStatus.REJECTED;
        this.decidedAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }

    /**
     * Update draft fields — only allowed when in DRAFT status.
     */
    public void updateDraft(String businessName, String businessAddress,
                            String contactEmail, String contactPhone,
                            LicenseType licenseType, List<String> documentNames) {
        if (this.status != TradeLicenseStatus.DRAFT) {
            throw new IllegalStateException("Only DRAFT applications can be edited.");
        }
        this.businessName = businessName;
        this.businessAddress = businessAddress;
        this.contactEmail = contactEmail;
        this.contactPhone = contactPhone;
        this.licenseType = licenseType;
        this.documentNames = documentNames;
        this.updatedAt = LocalDateTime.now();
    }

    private String generateCertificateNumber() {
        return "TL-" + System.currentTimeMillis() + "-" + (id != null ? id : "NEW");
    }

    // ─── Getters & Setters ─────────────────────────────────────────

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getApplicantId() { return applicantId; }
    public void setApplicantId(Long applicantId) { this.applicantId = applicantId; }

    public String getBusinessName() { return businessName; }
    public void setBusinessName(String businessName) { this.businessName = businessName; }

    public String getBusinessAddress() { return businessAddress; }
    public void setBusinessAddress(String businessAddress) { this.businessAddress = businessAddress; }

    public String getContactEmail() { return contactEmail; }
    public void setContactEmail(String contactEmail) { this.contactEmail = contactEmail; }

    public String getContactPhone() { return contactPhone; }
    public void setContactPhone(String contactPhone) { this.contactPhone = contactPhone; }

    public LicenseType getLicenseType() { return licenseType; }
    public void setLicenseType(LicenseType licenseType) { this.licenseType = licenseType; }

    public TradeLicenseStatus getStatus() { return status; }
    public void setStatus(TradeLicenseStatus status) { this.status = status; }

    public List<String> getDocumentNames() { return documentNames; }
    public void setDocumentNames(List<String> documentNames) { this.documentNames = documentNames; }

    public Long getReviewedBy() { return reviewedBy; }
    public void setReviewedBy(Long reviewedBy) { this.reviewedBy = reviewedBy; }

    public String getReviewerNotes() { return reviewerNotes; }
    public void setReviewerNotes(String reviewerNotes) { this.reviewerNotes = reviewerNotes; }

    public Long getApprovedBy() { return approvedBy; }
    public void setApprovedBy(Long approvedBy) { this.approvedBy = approvedBy; }

    public String getRejectionReason() { return rejectionReason; }
    public void setRejectionReason(String rejectionReason) { this.rejectionReason = rejectionReason; }

    public String getCertificateNumber() { return certificateNumber; }
    public void setCertificateNumber(String certificateNumber) { this.certificateNumber = certificateNumber; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }

    public LocalDateTime getSubmittedAt() { return submittedAt; }
    public void setSubmittedAt(LocalDateTime submittedAt) { this.submittedAt = submittedAt; }

    public LocalDateTime getReviewedAt() { return reviewedAt; }
    public void setReviewedAt(LocalDateTime reviewedAt) { this.reviewedAt = reviewedAt; }

    public LocalDateTime getDecidedAt() { return decidedAt; }
    public void setDecidedAt(LocalDateTime decidedAt) { this.decidedAt = decidedAt; }
}