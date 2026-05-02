package org.tradeLicenseSystem.domain.model;

/**
 * Defines the authorized roles within the Trade License System.
 * This is the "Source of Truth" for identity-based logic.
 */
public enum UserRole {
    APPLICANT, // Can create applications and settle payments
    REVIEWER,  // Can accept or reject pending applications
    APPROVER   // Can give final legal approval to reviewed licenses
}
