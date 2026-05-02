package org.tradeLicenseSystem.infrastructure.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.tradeLicenseSystem.infrastructure.entity.UserEntity;

public interface UserRepository extends JpaRepository<UserEntity, Long> {
}