package org.tradeLicenseSystem.presentation.controller;

import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.tradeLicenseSystem.application.command.AuthCommandService;
import org.tradeLicenseSystem.infrastructure.entity.UserEntity;
import org.tradeLicenseSystem.presentation.dto.AuthResponse;
import org.tradeLicenseSystem.presentation.dto.LoginRequest;
import org.tradeLicenseSystem.presentation.dto.RegisterRequest;

@RestController
@RequestMapping("/api/v1/auth")
public class AuthController {

    private final AuthCommandService authService;

    public AuthController(AuthCommandService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody RegisterRequest request) {
        UserEntity user = authService.register(
                request.username(), request.email(), request.password(),
                request.fullName(), request.role());

        String token = authService.login(request.username(), request.password());

        return ResponseEntity.ok(new AuthResponse(
                token, user.getUsername(), user.getFullName(),
                user.getRole().name(), user.getId()));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        String token = authService.login(request.username(), request.password());
        UserEntity user = authService.getUserByUsername(request.username());

        return ResponseEntity.ok(new AuthResponse(
                token, user.getUsername(), user.getFullName(),
                user.getRole().name(), user.getId()));
    }
}
