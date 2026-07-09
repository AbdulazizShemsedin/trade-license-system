package org.tradeLicenseSystem.domain.repository;

import org.tradeLicenseSystem.domain.model.TradeLicense;
import org.tradeLicenseSystem.domain.model.TradeLicenseStatus;

import java.util.List;
import java.util.Optional;

/**
 * Domain repository contract — no framework dependencies.
 * Implementations reside in the infrastructure layer.
 */
public interface TradeLicenseRepository {
    TradeLicense save(TradeLicense license);
    Optional<TradeLicense> findById(Long id);
    List<TradeLicense> findAll();
    List<TradeLicense> findByApplicantId(Long applicantId);
    List<TradeLicense> findByStatus(TradeLicenseStatus status);
    List<TradeLicense> findByStatusIn(List<TradeLicenseStatus> statuses);
    long countByStatus(TradeLicenseStatus status);
    long countByApplicantId(Long applicantId);
}
