package com.codekar.backend.dto.problem;

import com.codekar.backend.enums.Difficulty;
import lombok.AllArgsConstructor;
import lombok.Data;

import java.time.LocalDateTime;

@AllArgsConstructor
@Data
public class ProblemResponseDTO {

    private Long id;

    private String title;

    private String slug;

    private String statement;

    private Difficulty difficulty;

    private Integer timeLimitMs;

    private Integer memoryLimitMb;

    private LocalDateTime createAt;
}
