package org.tradeLicenseSystem.domain.model;

/**
 * Defines the authorized roles within the Trade License System.
 * This is the "Source of Truth" for identity-based access control.
 */
public enum UserRole {
    APPLICANT, // Can create, edit DRAFT, and submit applications
    REVIEWER,  // Can claim SUBMITTED applications and transition to UNDER_REVIEW
    APPROVER   // Can issue final APPROVED or REJECTED decisions
}
