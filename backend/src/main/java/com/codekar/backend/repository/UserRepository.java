package com.codekar.backend.repository;

import com.codekar.backend.entity.UserEntity;
import org.springframework.data.domain.Example;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<UserEntity , Long> {
    Optional<UserEntity> findByEmail(String email);

    boolean existsByUsername(String username);

    UserEntity findByUsername(String username);

    boolean existsByEmail(String email);
}
