package org.tradeLicenseSystem.presentation.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.tradeLicenseSystem.application.command.TradeLicenseCommandService;
import org.tradeLicenseSystem.domain.model.TradeLicense;
import org.tradeLicenseSystem.presentation.dto.TradeLicenseRequest;

import java.util.List;

@RestController
@RequestMapping("/api/trade-license")
public class TradeLicenseController {
    private final TradeLicenseCommandService commandService;

    public TradeLicenseController(TradeLicenseCommandService commandService) {
        this.commandService = commandService;
    }

    @GetMapping("/{id}")
    public TradeLicense getById(@PathVariable Long id) {
        TradeLicense license = commandService.findById(id);
        if (license == null) {
            throw new RuntimeException("License not found with ID: " + id);
        }
        return license;
    }

    @GetMapping("/all")
    public List<TradeLicense> getAll() {
        return commandService.findAll();
    }

    @PostMapping("/request")
    public ResponseEntity<TradeLicense> requestLicense(@RequestBody TradeLicenseRequest request) {
        // Now you pass the individual fields extracted from the request
        TradeLicense created = commandService.requestNewApplication(
                request.applicantName(),
                request.documents(),
                request.licenseType()
        );
        return ResponseEntity.ok(created);
    }

    @PutMapping("/{id}/review")
    public ResponseEntity<TradeLicense> reviewLicense(
            @PathVariable Long id,
            @RequestParam String action,
            @RequestHeader("X-User-ID") Long userId) { // Captures the ID from Postman

        // Pass the userId to the service for the RBAC check
        TradeLicense reviewed = commandService.reviewApplication(id, action, userId);
        return ResponseEntity.ok(reviewed);
    }


    @PutMapping("/{id}/approve")
    public ResponseEntity<TradeLicense> approveLicense(
            @PathVariable Long id,
            @RequestParam String action,
            @RequestHeader("X-User-ID") Long userId) {

    TradeLicense approved = commandService.approveApplication(id, action, userId);
    return ResponseEntity.ok(approved);
}

    @PutMapping("/{id}/settle-payment")
    public ResponseEntity<TradeLicense> settlePayment(@PathVariable Long id) {
        TradeLicense settledLicense = commandService.settlePayment(id);
        return ResponseEntity.ok(settledLicense);
    }
}