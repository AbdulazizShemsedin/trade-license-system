package org.tradeLicenseSystem.domain.model;

/**
 * Strict workflow states for a Trade License application.
 * Transitions: DRAFT -> SUBMITTED -> UNDER_REVIEW -> APPROVED | REJECTED
 */
public enum TradeLicenseStatus {
    DRAFT,
    SUBMITTED,
    UNDER_REVIEW,
    APPROVED,
    REJECTED
}
