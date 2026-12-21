package com.codekar.backend.repository;

import com.codekar.backend.entity.SubmissionEntity;
import com.codekar.backend.entity.UserEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SubmissionRepository extends JpaRepository<SubmissionEntity , Long> {
    List<SubmissionEntity> findByUserEntity(UserEntity user);
}
