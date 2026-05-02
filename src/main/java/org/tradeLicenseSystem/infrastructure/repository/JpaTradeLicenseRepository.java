package org.tradeLicenseSystem.infrastructure.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.tradeLicenseSystem.infrastructure.entity.TradeLicenseEntity;

public interface JpaTradeLicenseRepository extends JpaRepository<TradeLicenseEntity, Long> {}