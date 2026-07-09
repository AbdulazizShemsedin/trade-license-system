package org.tradeLicenseSystem.infrastructure.security;

/**
 * Simple principal object carried in the SecurityContext.
 * Exposes userId, username, and role to downstream controllers.
 */
public record AuthenticatedUser(Long userId, String username, String role) {
}
