package com.codekar.backend.repository;

import com.codekar.backend.entity.TestCaseEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TestCaseRepository extends JpaRepository<TestCaseEntity , Long> {
    int findMaxOrderNoByProblemEntity_Id(Long problemId);
    List<TestCaseEntity> findByProblemEntity_IdOrderByOrderNoAsc(Long problemId);
}
