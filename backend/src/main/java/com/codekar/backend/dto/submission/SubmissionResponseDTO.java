package com.codekar.backend.dto.submission;

import com.codekar.backend.enums.Language;
import com.codekar.backend.enums.Verdict;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SubmissionResponseDTO {
    private Long id;
    private String problemSlug;
    private Language language;
    private String code; // Sirf single submission detail me bhejenge
    private Verdict verdict;
    private Integer runtimeMs;
    private Integer memoryKb;
    private LocalDateTime createdAt;
}
