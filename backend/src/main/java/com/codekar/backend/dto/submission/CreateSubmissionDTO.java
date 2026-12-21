package com.codekar.backend.dto.submission;

import com.codekar.backend.enums.Language;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CreateSubmissionDTO {

    @Enumerated(EnumType.STRING)
    @NotNull(message = "language is required")
    private Language language;

    @NotBlank(message = "code is required")
    @jakarta.validation.constraints.Size(max=50000)
    private String code;
}
