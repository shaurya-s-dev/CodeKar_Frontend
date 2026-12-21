package com.codekar.backend.dto.testcase;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Builder
@Data
@NoArgsConstructor
@AllArgsConstructor
public class AdminTestCaseResponseDTO {
    private Long id;
    private String input;
    private String expected_output;
    private boolean isSample;
    private Long problem_id;
    private Integer orderNo;
}
