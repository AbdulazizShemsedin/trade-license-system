package org.tradeLicenseSystem.domain.factory;

import org.springframework.stereotype.Component;
import org.tradeLicenseSystem.domain.model.LicenseType;
import org.tradeLicenseSystem.domain.model.TradeLicense;
import org.tradeLicenseSystem.domain.model.TradeLicenseStatus;
import java.util.List;

@Component
public class TradeLicenseFactory {

    public TradeLicense createDraft(String applicantName, List<String> documents, LicenseType type) {
        TradeLicense license = new TradeLicense();
        license.setApplicantName(applicantName);
        license.setDocuments(documents);
        license.setLicenseType(type);
        license.setPaymentSettled(false); // Default state
        license.setStatus(TradeLicenseStatus.DRAFT); // Initialize in DRAFT status
        return license;
    }
}