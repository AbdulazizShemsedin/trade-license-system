package org.tradeLicenseSystem.infrastructure.repository;

import org.springframework.stereotype.Repository;
import org.tradeLicenseSystem.domain.model.TradeLicense;
import org.tradeLicenseSystem.domain.repository.TradeLicenseRepository;
import org.tradeLicenseSystem.infrastructure.entity.TradeLicenseEntity;
import org.tradeLicenseSystem.infrastructure.mapper.TradeLicenseMapper;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Repository
public class TradeLicenseRepositoryImpl implements TradeLicenseRepository {
    private final JpaTradeLicenseRepository jpaRepo;

    public TradeLicenseRepositoryImpl(JpaTradeLicenseRepository jpaRepo) {
        this.jpaRepo = jpaRepo;
    }

    @Override
    public TradeLicense save(TradeLicense license) {
        TradeLicenseEntity entity = TradeLicenseMapper.toEntity(license);
        TradeLicenseEntity saved = jpaRepo.save(entity);
        return TradeLicenseMapper.toDomain(saved);
    }

    @Override
    public TradeLicense findById(Long id) {
        return jpaRepo.findById(id)
                .map(TradeLicenseMapper::toDomain)
                .orElse(null);
    }

    // This is the part that was missing:
    @Override
    public List<TradeLicense> findAll() {
        return jpaRepo.findAll().stream()
                .map(TradeLicenseMapper::toDomain)
                .collect(Collectors.toList());
    }
}