package org.tradeLicenseSystem.infrastructure.mapper;

import org.tradeLicenseSystem.domain.model.TradeLicense;
import org.tradeLicenseSystem.infrastructure.entity.TradeLicenseEntity;

public class TradeLicenseMapper {
    public static TradeLicenseEntity toEntity(TradeLicense domain) {
        if (domain == null) return null;
        TradeLicenseEntity entity = new TradeLicenseEntity();
        entity.setId(domain.getId());
        entity.setApplicantName(domain.getApplicantName());
        entity.setStatus(domain.getStatus());
        entity.setDocuments(domain.getDocuments());
        entity.setPaymentSettled(domain.isPaymentSettled());
        entity.setLicenseType(domain.getLicenseType());
        return entity;
    }

    public static TradeLicense toDomain(TradeLicenseEntity entity) {
        if (entity == null) return null;
        TradeLicense domain = new TradeLicense();
        domain.setId(entity.getId());
        domain.setApplicantName(entity.getApplicantName());
        domain.setStatus(entity.getStatus());
        domain.setDocuments(entity.getDocuments());
        domain.setPaymentSettled(entity.isPaymentSettled());
        domain.setLicenseType(entity.getLicenseType());
        return domain;
    }
}