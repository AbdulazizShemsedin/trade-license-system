package org.tradeLicenseSystem.infrastructure.repository;

import org.springframework.stereotype.Repository;
import org.tradeLicenseSystem.domain.model.TradeLicense;
import org.tradeLicenseSystem.domain.model.TradeLicenseStatus;
import org.tradeLicenseSystem.domain.repository.TradeLicenseRepository;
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
        var entity = TradeLicenseMapper.toEntity(license);
        var saved = jpaRepo.save(entity);
        return TradeLicenseMapper.toDomain(saved);
    }

    @Override
    public Optional<TradeLicense> findById(Long id) {
        return jpaRepo.findById(id).map(TradeLicenseMapper::toDomain);
    }

    @Override
    public List<TradeLicense> findAll() {
        return jpaRepo.findAll().stream()
                .map(TradeLicenseMapper::toDomain)
                .collect(Collectors.toList());
    }

    @Override
    public List<TradeLicense> findByApplicantId(Long applicantId) {
        return jpaRepo.findByApplicantId(applicantId).stream()
                .map(TradeLicenseMapper::toDomain)
                .collect(Collectors.toList());
    }

    @Override
    public List<TradeLicense> findByStatus(TradeLicenseStatus status) {
        return jpaRepo.findByStatus(status).stream()
                .map(TradeLicenseMapper::toDomain)
                .collect(Collectors.toList());
    }

    @Override
    public List<TradeLicense> findByStatusIn(List<TradeLicenseStatus> statuses) {
        return jpaRepo.findByStatusIn(statuses).stream()
                .map(TradeLicenseMapper::toDomain)
                .collect(Collectors.toList());
    }

    @Override
    public long countByStatus(TradeLicenseStatus status) {
        return jpaRepo.countByStatus(status);
    }

    @Override
    public long countByApplicantId(Long applicantId) {
        return jpaRepo.countByApplicantId(applicantId);
    }
}