package com.codekar.backend.dto.testcase;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;

@Getter
public class CreateTestCaseDTO {
    //problem nhi loge because create Test Case aise end point pe rahega jidhar URL me slug rahega toh slug se problem entity nikal lenge easily !!

    @NotBlank(message = "input is required")
    private String input;

    @NotBlank(message = "output is required")
    private String expected_output;

    @NotNull(message = "Is sample flag is required")
    private boolean isSample;

    @NotNull(message = "Order number is required")
    @Min(value = 1, message = "Order number should start from 1")
    private Integer orderNo;

    public boolean getIsSample(){
        return isSample;
    }
}
