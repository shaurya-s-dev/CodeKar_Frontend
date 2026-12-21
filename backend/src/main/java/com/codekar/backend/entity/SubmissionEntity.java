package com.codekar.backend.entity;

import com.codekar.backend.enums.Language;
import com.codekar.backend.enums.Verdict;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SubmissionEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY , optional = false)
    @JoinColumn(name = "user_id" , nullable = false)
    private UserEntity userEntity;

    @ManyToOne(fetch = FetchType.LAZY , optional = false)
    @JoinColumn(name = "problem_id" , nullable = false)
    private ProblemEntity problemEntity;

    @Enumerated(EnumType.STRING)
    @Column(name = "language" , nullable = false)
    private Language language;

    @Column(columnDefinition = "TEXT" , nullable = false)
    private String code;

    @Enumerated(EnumType.STRING)
    @Column(name = "Verdict")
    private Verdict verdict;

    @Column(name = "runtime_ms")
    private Integer runtimeMs;

    @Column(name = "memory_kb")
    private Integer memoryKb;

    @Column(name = "created_at" , nullable = false)
    private LocalDateTime createdAt;

    @PrePersist
    void onCreate(){
        createdAt = LocalDateTime.now();
    }

}
