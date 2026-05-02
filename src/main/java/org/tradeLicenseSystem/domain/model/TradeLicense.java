package org.tradeLicenseSystem.domain.model;

import java.util.List;

public class TradeLicense {
    private Long id;
    private String applicantName;
    private LicenseType licenseType;
    private TradeLicenseStatus status;
    private List<String> documents;
    private boolean paymentSettled;

    // Default Constructor
    public TradeLicense() {}


    public void settlePayment() {
        if (this.status == TradeLicenseStatus.DRAFT) {
            throw new IllegalStateException("Cannot settle payment for a draft application. Please submit first.");
        }
        this.paymentSettled = true;
    }

    // Business Logic
    public void submit() {
        this.status = TradeLicenseStatus.PENDING;
    }

    public void processReview(String action) {
        if (!this.paymentSettled) {
            throw new IllegalStateException("Workflow Violation: Payment must be settled before review can proceed.");
        }

        if (this.status != TradeLicenseStatus.PENDING) {
            throw new IllegalStateException("Only pending applications can be reviewed.");
        }

        this.status = switch (action.toUpperCase()) {
            case "ACCEPT" -> TradeLicenseStatus.REVIEWED;
            case "REJECT" -> TradeLicenseStatus.REJECTED;
            case "ADJUST" -> TradeLicenseStatus.ADJUSTMENT_REQUIRED;
            default -> throw new IllegalArgumentException("Invalid action: " + action);
        };
    }

    public void processFinalApproval(String action) {
        if (this.status != TradeLicenseStatus.REVIEWED) throw new IllegalStateException("Application must be reviewed first.");
        this.status = switch (action.toUpperCase()) {
            case "APPROVE" -> TradeLicenseStatus.APPROVED;
            case "REJECT" -> TradeLicenseStatus.REJECTED;
            case "REREVIEW" -> TradeLicenseStatus.PENDING;
            default -> throw new IllegalArgumentException("Invalid action: " + action);
        };
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getApplicantName() { return applicantName; }
    public void setApplicantName(String applicantName) { this.applicantName = applicantName; }
    public LicenseType getLicenseType() { return licenseType; }
    public void setLicenseType(LicenseType licenseType) { this.licenseType = licenseType; }
    public TradeLicenseStatus getStatus() { return status; }
    public void setStatus(TradeLicenseStatus status) { this.status = status; }
    public List<String> getDocuments() { return documents; }
    public void setDocuments(List<String> documents) { this.documents = documents; }
    public boolean isPaymentSettled() { return paymentSettled; }
    public void setPaymentSettled(boolean paymentSettled) { this.paymentSettled = paymentSettled; }
}