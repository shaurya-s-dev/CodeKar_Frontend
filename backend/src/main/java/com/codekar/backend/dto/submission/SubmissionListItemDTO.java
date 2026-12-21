package com.codekar.backend.dto.submission;

import com.codekar.backend.enums.Language;
import com.codekar.backend.enums.Verdict;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@lombok.Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class SubmissionListItemDTO {
    private Long id;
    private Language language;
    private Verdict verdict;
    private Integer timeMs;
    private Integer memoryMs;
    private LocalDateTime createdAt;
}
