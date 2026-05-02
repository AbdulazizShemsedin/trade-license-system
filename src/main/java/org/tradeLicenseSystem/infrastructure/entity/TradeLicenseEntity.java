package org.tradeLicenseSystem.infrastructure.entity;

import jakarta.persistence.*;
import org.tradeLicenseSystem.domain.model.LicenseType;
import org.tradeLicenseSystem.domain.model.TradeLicenseStatus;
import java.util.List;

@Entity
@Table(name = "trade_licenses")
public class TradeLicenseEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String applicantName;

    @Enumerated(EnumType.STRING)
    private TradeLicenseStatus status;

    @ElementCollection
    private List<String> documents;
    private boolean paymentSettled;

    @Enumerated(EnumType.STRING)
    private LicenseType licenseType;

    // Getters/Setters... (Standard JPA boilerplate)
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getApplicantName() { return applicantName; }
    public void setApplicantName(String applicantName) { this.applicantName = applicantName; }
    public TradeLicenseStatus getStatus() { return status; }
    public void setStatus(TradeLicenseStatus status) { this.status = status; }
    public List<String> getDocuments() { return documents; }
    public void setDocuments(List<String> documents) { this.documents = documents; }
    public boolean isPaymentSettled() { return paymentSettled; }
    public void setPaymentSettled(boolean paymentSettled) { this.paymentSettled = paymentSettled; }
    public LicenseType getLicenseType() { return licenseType; }
    public void setLicenseType(LicenseType licenseType) { this.licenseType = licenseType; }
}