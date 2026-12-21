package com.codekar.backend.dto.problem;

import com.codekar.backend.enums.Difficulty;
import jakarta.validation.constraints.*;
import lombok.Getter;

@Getter
public class CreateProblemRequestDTO {

    @NotBlank(message = "Problem title required")
    @Size(max = 200)
    private String title;

    @NotBlank(message = "Problem statement required")
    private String statement;

    @NotNull(message = "Problem difficulty required")
    private Difficulty difficulty;

    @NotNull
    @Min(value = 100 , message = "Time limit should be greater than 0.1s")
    @Max(value = 10000 , message = "Time limit can be atmax 10s")
    private Integer timeLimitMs;

    @NotNull
    @Min(value = 16 , message = "Time limit should be greater than 16Mb")
    @Max(value = 1024 , message = "Time limit can be atmax 1024Mb")
    private Integer memoryLimitMb;
}
