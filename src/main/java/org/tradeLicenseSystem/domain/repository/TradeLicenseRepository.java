package org.tradeLicenseSystem.domain.repository;

import org.tradeLicenseSystem.domain.model.TradeLicense;

import java.util.List;
import java.util.Optional;

public interface TradeLicenseRepository {
    TradeLicense save(TradeLicense license);
    TradeLicense  findById(Long id);
    List<TradeLicense> findAll();
}
