package org.tradeLicenseSystem.application.command;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.tradeLicenseSystem.domain.factory.TradeLicenseFactory;
import org.tradeLicenseSystem.domain.model.LicenseType;
import org.tradeLicenseSystem.domain.model.TradeLicense;
import org.tradeLicenseSystem.domain.model.UserRole;
import org.tradeLicenseSystem.domain.repository.TradeLicenseRepository;
import org.tradeLicenseSystem.infrastructure.entity.UserEntity;
import org.tradeLicenseSystem.infrastructure.repository.UserRepository;

import java.util.List;

@Service
@Transactional
public class TradeLicenseCommandService {
    private final TradeLicenseRepository repository;
    private final TradeLicenseFactory factory; // Inject the factory
    private final UserRepository userRepository;

    public TradeLicenseCommandService(TradeLicenseRepository repository, TradeLicenseFactory factory, UserRepository userRepository) {
        this.repository = repository;
        this.factory = factory;
        this.userRepository = userRepository;
    }

    public TradeLicense settlePayment(Long id) {
        TradeLicense license = repository.findById(id);
        if (license == null) {
            throw new RuntimeException("License not found with ID: " + id);
        }

        // Execute the domain logic
        license.settlePayment();

        // Save the updated state
        return repository.save(license);
    }

    public TradeLicense findById(Long id) {
        return repository.findById(id);
    }

    public List<TradeLicense> findAll() {
        return repository.findAll();
    }

    public TradeLicense requestNewApplication(String applicantName, List<String> documents, LicenseType type) {
        TradeLicense license = factory.createDraft(applicantName, documents, type);
        license.submit();
        return repository.save(license);
    }

    public TradeLicense reviewApplication(Long id, String action, Long userId) {
        // 1. Verify Identity
        UserEntity user = userRepository.findById(userId)
                .orElseThrow(() -> new SecurityException("User not found!"));

        // 2. Verify Role (RBAC)
        if (user.getRole() != UserRole.REVIEWER) {
            throw new SecurityException("Access Denied!: User is not a Reviewer.");
        }

        TradeLicense license = repository.findById(id);
        // Manual null check instead of .orElseThrow()
        if (license == null) {
            throw new RuntimeException("License not found with ID: " + id);
        }

        license.processReview(action);
        return repository.save(license);
    }

    public TradeLicense approveApplication(Long id, String action, Long userId) {
        // 1. Verify Identity
        UserEntity user = userRepository.findById(userId)
                .orElseThrow(() -> new SecurityException("User not found!"));

        // 2. Verify Role (RBAC)
        if (user.getRole() != UserRole.APPROVER) {
            throw new SecurityException("Access Denied: User is not an Approver.");
        }

        TradeLicense license = repository.findById(id);
        if (license == null) {
            throw new RuntimeException("License not found with ID: " + id);
        }

        license.processFinalApproval(action);
        return repository.save(license);
    }
}