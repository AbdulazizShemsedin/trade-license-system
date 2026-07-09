package org.tradeLicenseSystem.presentation.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.tradeLicenseSystem.application.query.TradeLicenseQueryService;
import org.tradeLicenseSystem.domain.model.TradeLicense;
import org.tradeLicenseSystem.infrastructure.entity.AuditLogEntity;
import org.tradeLicenseSystem.infrastructure.security.AuthenticatedUser;
import org.tradeLicenseSystem.presentation.dto.LicenseResponse;

import java.util.List;
import java.util.Map;

/**
 * Query controller — all read-only license operations.
 */
@RestController
@RequestMapping("/api/v1/licenses")
public class LicenseQueryController {

    private final TradeLicenseQueryService queryService;

    public LicenseQueryController(TradeLicenseQueryService queryService) {
        this.queryService = queryService;
    }

    @GetMapping("/my-applications")
    public ResponseEntity<List<LicenseResponse>> getMyApplications(
            @AuthenticationPrincipal AuthenticatedUser user) {

        List<LicenseResponse> results = queryService.getMyApplications(user.userId())
                .stream().map(LicenseResponse::fromDomain).toList();
        return ResponseEntity.ok(results);
    }

    @GetMapping("/pending-review")
    public ResponseEntity<List<LicenseResponse>> getPendingReview() {
        List<LicenseResponse> results = queryService.getPendingReview()
                .stream().map(LicenseResponse::fromDomain).toList();
        return ResponseEntity.ok(results);
    }

    @GetMapping("/pending-approval")
    public ResponseEntity<List<LicenseResponse>> getPendingApproval() {
        List<LicenseResponse> results = queryService.getPendingApproval()
                .stream().map(LicenseResponse::fromDomain).toList();
        return ResponseEntity.ok(results);
    }

    @GetMapping("/{id}")
    public ResponseEntity<LicenseResponse> getById(
            @PathVariable Long id,
            @AuthenticationPrincipal AuthenticatedUser user) {

        TradeLicense license = queryService.getById(id, user.userId(), user.role());
        return ResponseEntity.ok(LicenseResponse.fromDomain(license));
    }

    @GetMapping("/{id}/audit-log")
    public ResponseEntity<List<AuditLogEntity>> getAuditLog(@PathVariable Long id) {
        return ResponseEntity.ok(queryService.getAuditLog(id));
    }

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Long>> getStats() {
        return ResponseEntity.ok(queryService.getDashboardStats());
    }

    @GetMapping("/all")
    public ResponseEntity<List<LicenseResponse>> getAll() {
        List<LicenseResponse> results = queryService.getAllApplications()
                .stream().map(LicenseResponse::fromDomain).toList();
        return ResponseEntity.ok(results);
    }
}
