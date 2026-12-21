package com.codekar.backend.dto.auth;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;

@Getter
public class LoginRequestDTO {

    @NotBlank(message = "username is required")
    private String username;

    @NotBlank
    @Size(min = 8 , max = 24 , message = "Password must be of size 8 to 24")
    private String password;
}
