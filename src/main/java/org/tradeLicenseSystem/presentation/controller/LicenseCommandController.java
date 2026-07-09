package org.tradeLicenseSystem.presentation.controller;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.tradeLicenseSystem.application.command.TradeLicenseCommandService;
import org.tradeLicenseSystem.domain.model.TradeLicense;
import org.tradeLicenseSystem.infrastructure.security.AuthenticatedUser;
import org.tradeLicenseSystem.presentation.dto.*;

import java.util.Collections;

/**
 * Command controller — all state-mutating license operations.
 * Uses @AuthenticationPrincipal to extract JWT-authenticated user.
 */
@RestController
@RequestMapping("/api/v1/licenses")
public class LicenseCommandController {

    private final TradeLicenseCommandService commandService;

    public LicenseCommandController(TradeLicenseCommandService commandService) {
        this.commandService = commandService;
    }

    @PostMapping
    public ResponseEntity<LicenseResponse> createDraft(
            @Valid @RequestBody CreateLicenseRequest request,
            @AuthenticationPrincipal AuthenticatedUser user) {

        TradeLicense license = commandService.createDraft(
                user.userId(), request.businessName(), request.businessAddress(),
                request.contactEmail(), request.contactPhone(),
                request.licenseType(),
                request.documentNames() != null ? request.documentNames() : Collections.emptyList());

        return ResponseEntity.status(HttpStatus.CREATED).body(LicenseResponse.fromDomain(license));
    }

    @PutMapping("/{id}")
    public ResponseEntity<LicenseResponse> updateDraft(
            @PathVariable Long id,
            @Valid @RequestBody CreateLicenseRequest request,
            @AuthenticationPrincipal AuthenticatedUser user) {

        TradeLicense license = commandService.updateDraft(
                id, user.userId(), request.businessName(), request.businessAddress(),
                request.contactEmail(), request.contactPhone(),
                request.licenseType(),
                request.documentNames() != null ? request.documentNames() : Collections.emptyList());

        return ResponseEntity.ok(LicenseResponse.fromDomain(license));
    }

    @PostMapping("/{id}/submit")
    public ResponseEntity<LicenseResponse> submit(
            @PathVariable Long id,
            @AuthenticationPrincipal AuthenticatedUser user) {

        TradeLicense license = commandService.submitApplication(id, user.userId());
        return ResponseEntity.ok(LicenseResponse.fromDomain(license));
    }

    @PostMapping("/{id}/review")
    public ResponseEntity<LicenseResponse> startReview(
            @PathVariable Long id,
            @AuthenticationPrincipal AuthenticatedUser user) {

        TradeLicense license = commandService.startReview(id, user.userId(), user.username());
        return ResponseEntity.ok(LicenseResponse.fromDomain(license));
    }

    @PostMapping("/{id}/approve")
    public ResponseEntity<LicenseResponse> approve(
            @PathVariable Long id,
            @RequestBody(required = false) ApprovalRequest request,
            @AuthenticationPrincipal AuthenticatedUser user) {

        String notes = request != null ? request.notes() : null;
        TradeLicense license = commandService.approveApplication(
                id, user.userId(), user.username(), notes);
        return ResponseEntity.ok(LicenseResponse.fromDomain(license));
    }

    @PostMapping("/{id}/reject")
    public ResponseEntity<LicenseResponse> reject(
            @PathVariable Long id,
            @Valid @RequestBody RejectionRequest request,
            @AuthenticationPrincipal AuthenticatedUser user) {

        TradeLicense license = commandService.rejectApplication(
                id, user.userId(), user.username(), request.reason());
        return ResponseEntity.ok(LicenseResponse.fromDomain(license));
    }
}
