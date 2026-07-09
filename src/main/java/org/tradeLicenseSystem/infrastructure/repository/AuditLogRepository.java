package org.tradeLicenseSystem.infrastructure.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.tradeLicenseSystem.infrastructure.entity.AuditLogEntity;

import java.util.List;

public interface AuditLogRepository extends JpaRepository<AuditLogEntity, Long> {
    List<AuditLogEntity> findByLicenseIdOrderByTimestampDesc(Long licenseId);
}
