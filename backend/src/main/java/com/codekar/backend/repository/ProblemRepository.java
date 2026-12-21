package com.codekar.backend.repository;

import com.codekar.backend.entity.ProblemEntity;
import com.codekar.backend.enums.Difficulty;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ProblemRepository extends JpaRepository<ProblemEntity , Long> {
    Optional<ProblemEntity> findBySlug(String slug);

    boolean existsBySlug(String slug);

    boolean existsByTitle(String title);

    List<ProblemEntity> findByDifficulty(Difficulty difficulty);

}
