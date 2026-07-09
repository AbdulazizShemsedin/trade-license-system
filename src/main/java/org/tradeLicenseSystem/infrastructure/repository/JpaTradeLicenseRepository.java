package org.tradeLicenseSystem.infrastructure.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.tradeLicenseSystem.domain.model.TradeLicenseStatus;
import org.tradeLicenseSystem.infrastructure.entity.TradeLicenseEntity;

import java.util.List;

public interface JpaTradeLicenseRepository extends JpaRepository<TradeLicenseEntity, Long> {
    List<TradeLicenseEntity> findByApplicantId(Long applicantId);
    List<TradeLicenseEntity> findByStatus(TradeLicenseStatus status);
    List<TradeLicenseEntity> findByStatusIn(List<TradeLicenseStatus> statuses);
    long countByStatus(TradeLicenseStatus status);
    long countByApplicantId(Long applicantId);
}