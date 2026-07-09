package org.tradeLicenseSystem.infrastructure.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.tradeLicenseSystem.domain.model.LicenseType;
import org.tradeLicenseSystem.domain.model.TradeLicenseStatus;
import org.tradeLicenseSystem.domain.model.UserRole;
import org.tradeLicenseSystem.infrastructure.entity.AuditLogEntity;
import org.tradeLicenseSystem.infrastructure.entity.TradeLicenseEntity;
import org.tradeLicenseSystem.infrastructure.entity.UserEntity;
import org.tradeLicenseSystem.infrastructure.repository.AuditLogRepository;
import org.tradeLicenseSystem.infrastructure.repository.JpaTradeLicenseRepository;
import org.tradeLicenseSystem.infrastructure.repository.UserRepository;

import java.time.LocalDateTime;
import java.util.List;

/**
 * Seeds realistic demo data ONLY when running under the 'dev' profile.
 * Creates 3 users (one per role) and sample license applications in various workflow states.
 */
@Component
@Profile("dev")
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepo;
    private final JpaTradeLicenseRepository licenseRepo;
    private final AuditLogRepository auditRepo;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(UserRepository userRepo, JpaTradeLicenseRepository licenseRepo,
                      AuditLogRepository auditRepo, PasswordEncoder passwordEncoder) {
        this.userRepo = userRepo;
        this.licenseRepo = licenseRepo;
        this.auditRepo = auditRepo;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        if (userRepo.count() > 0) {
            System.out.println("[DataSeeder] Data already exists — skipping seed.");
            return;
        }

        System.out.println("[DataSeeder] Seeding demo data for dev profile...");

        // ─── Users ─────────────────────────────────────────────────
        UserEntity applicant = createUser("applicant", "applicant@tradelicense.dev",
                "password123", "Abebe Kebede", UserRole.APPLICANT);
        UserEntity reviewer = createUser("reviewer", "reviewer@tradelicense.dev",
                "password123", "Sara Tesfaye", UserRole.REVIEWER);
        UserEntity approver = createUser("approver", "approver@tradelicense.dev",
                "password123", "Daniel Hailu", UserRole.APPROVER);

        // ─── License Applications in Various States ────────────────

        // 1. DRAFT application
        TradeLicenseEntity draft = createLicense(applicant.getId(), "Abyssinia Coffee Exports",
                "Bole Road, Addis Ababa", "abebe@coffee.et", "+251911234567",
                LicenseType.EXPORT, TradeLicenseStatus.DRAFT,
                List.of("business_plan.pdf", "tax_clearance.pdf"));
        logAudit(draft.getId(), "CREATED", applicant.getFullName(), applicant.getId(),
                "Application created as draft", null, "DRAFT");

        // 2. SUBMITTED application
        TradeLicenseEntity submitted = createLicense(applicant.getId(), "Merkato Wholesale Trading",
                "Merkato Market, Addis Ababa", "abebe@merkato.et", "+251922345678",
                LicenseType.WHOLESALE, TradeLicenseStatus.SUBMITTED,
                List.of("registration_cert.pdf", "id_copy.pdf", "lease_agreement.pdf"));
        logAudit(submitted.getId(), "CREATED", applicant.getFullName(), applicant.getId(),
                "Application created as draft", null, "DRAFT");
        logAudit(submitted.getId(), "SUBMITTED", applicant.getFullName(), applicant.getId(),
                "Application submitted for review", "DRAFT", "SUBMITTED");

        // 3. UNDER_REVIEW application
        TradeLicenseEntity underReview = createLicense(applicant.getId(), "Habesha Textiles Manufacturing",
                "Industrial Zone, Hawassa", "abebe@textiles.et", "+251933456789",
                LicenseType.MANUFACTURING, TradeLicenseStatus.UNDER_REVIEW,
                List.of("factory_permit.pdf", "environmental_cert.pdf", "business_license.pdf"));
        underReview.setReviewedBy(reviewer.getId());
        underReview.setReviewedAt(LocalDateTime.now().minusDays(1));
        licenseRepo.save(underReview);
        logAudit(underReview.getId(), "CREATED", applicant.getFullName(), applicant.getId(),
                "Application created", null, "DRAFT");
        logAudit(underReview.getId(), "SUBMITTED", applicant.getFullName(), applicant.getId(),
                "Application submitted", "DRAFT", "SUBMITTED");
        logAudit(underReview.getId(), "REVIEW_STARTED", reviewer.getFullName(), reviewer.getId(),
                "Review assigned to Sara Tesfaye", "SUBMITTED", "UNDER_REVIEW");

        // 4. APPROVED application
        TradeLicenseEntity approved = createLicense(applicant.getId(), "Blue Nile Import Services",
                "Churchill Avenue, Addis Ababa", "abebe@bluenile.et", "+251944567890",
                LicenseType.IMPORT, TradeLicenseStatus.APPROVED,
                List.of("import_permit.pdf", "customs_registration.pdf"));
        approved.setReviewedBy(reviewer.getId());
        approved.setApprovedBy(approver.getId());
        approved.setCertificateNumber("TL-2024-00001");
        approved.setReviewerNotes("All documents verified. Business compliant.");
        approved.setReviewedAt(LocalDateTime.now().minusDays(5));
        approved.setDecidedAt(LocalDateTime.now().minusDays(3));
        licenseRepo.save(approved);
        logAudit(approved.getId(), "APPROVED", approver.getFullName(), approver.getId(),
                "License approved — Certificate: TL-2024-00001", "UNDER_REVIEW", "APPROVED");

        // 5. REJECTED application
        TradeLicenseEntity rejected = createLicense(applicant.getId(), "Quick Cash Retail",
                "Piazza, Addis Ababa", "abebe@quickcash.et", "+251955678901",
                LicenseType.RETAIL, TradeLicenseStatus.REJECTED,
                List.of("shop_lease.pdf"));
        rejected.setReviewedBy(reviewer.getId());
        rejected.setApprovedBy(approver.getId());
        rejected.setRejectionReason("Incomplete documentation. Missing tax clearance certificate and valid business registration.");
        rejected.setReviewedAt(LocalDateTime.now().minusDays(4));
        rejected.setDecidedAt(LocalDateTime.now().minusDays(2));
        licenseRepo.save(rejected);
        logAudit(rejected.getId(), "REJECTED", approver.getFullName(), approver.getId(),
                "Rejected: Missing documentation", "UNDER_REVIEW", "REJECTED");

        System.out.println("[DataSeeder] ✅ Seeded 3 users and 5 sample applications.");
        System.out.println("[DataSeeder] Credentials — username: applicant/reviewer/approver, password: password123");
    }

    private UserEntity createUser(String username, String email, String rawPassword,
                                   String fullName, UserRole role) {
        UserEntity user = new UserEntity();
        user.setUsername(username);
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(rawPassword));
        user.setFullName(fullName);
        user.setRole(role);
        return userRepo.save(user);
    }

    private TradeLicenseEntity createLicense(Long applicantId, String businessName, String address,
                                              String email, String phone, LicenseType type,
                                              TradeLicenseStatus status, List<String> docs) {
        TradeLicenseEntity entity = new TradeLicenseEntity();
        entity.setApplicantId(applicantId);
        entity.setBusinessName(businessName);
        entity.setBusinessAddress(address);
        entity.setContactEmail(email);
        entity.setContactPhone(phone);
        entity.setLicenseType(type);
        entity.setStatus(status);
        entity.setDocumentNames(docs);
        entity.setCreatedAt(LocalDateTime.now().minusDays(7));
        entity.setUpdatedAt(LocalDateTime.now());
        if (status != TradeLicenseStatus.DRAFT) {
            entity.setSubmittedAt(LocalDateTime.now().minusDays(6));
        }
        return licenseRepo.save(entity);
    }

    private void logAudit(Long licenseId, String action, String performedBy,
                           Long userId, String details, String prevStatus, String newStatus) {
        AuditLogEntity log = new AuditLogEntity();
        log.setLicenseId(licenseId);
        log.setAction(action);
        log.setPerformedBy(performedBy);
        log.setPerformedByUserId(userId);
        log.setDetails(details);
        log.setPreviousStatus(prevStatus);
        log.setNewStatus(newStatus);
        auditRepo.save(log);
    }
}
