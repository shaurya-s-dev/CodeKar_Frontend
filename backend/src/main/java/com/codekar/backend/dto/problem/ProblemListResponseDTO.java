package com.codekar.backend.dto.problem;

import com.codekar.backend.enums.Difficulty;
import lombok.AllArgsConstructor;
import lombok.Data;

@AllArgsConstructor
@Data
public class ProblemListResponseDTO {
    private Long id;
    private String title;
    private String slug;
    private Difficulty difficulty;
}
