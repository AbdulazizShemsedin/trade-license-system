package org.tradeLicenseSystem.domain.factory;

import org.springframework.stereotype.Component;
import org.tradeLicenseSystem.domain.model.LicenseType;
import org.tradeLicenseSystem.domain.model.TradeLicense;
import org.tradeLicenseSystem.domain.model.TradeLicenseStatus;

import java.time.LocalDateTime;
import java.util.List;

/**
 * Factory for creating TradeLicense aggregates in a valid initial state.
 */
@Component
public class TradeLicenseFactory {

    public TradeLicense createDraft(Long applicantId, String businessName, String businessAddress,
                                    String contactEmail, String contactPhone,
                                    LicenseType licenseType, List<String> documentNames) {
        TradeLicense license = new TradeLicense();
        license.setApplicantId(applicantId);
        license.setBusinessName(businessName);
        license.setBusinessAddress(businessAddress);
        license.setContactEmail(contactEmail);
        license.setContactPhone(contactPhone);
        license.setLicenseType(licenseType);
        license.setDocumentNames(documentNames);
        license.setStatus(TradeLicenseStatus.DRAFT);
        license.setCreatedAt(LocalDateTime.now());
        license.setUpdatedAt(LocalDateTime.now());
        return license;
    }
}