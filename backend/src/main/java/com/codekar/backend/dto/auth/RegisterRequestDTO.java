package com.codekar.backend.dto.auth;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;

@Getter
public class RegisterRequestDTO {

    @NotBlank(message = "username is required")
    @Size(max=32)
    @jakarta.validation.constraints.Pattern(regexp="[A-Za-z0-9_]+")
    private String username;

    @NotBlank
    @Size(min = 8 , max = 24 , message = "Password must be of size 8 to 24")
    private String password;

    @NotBlank
    @Email(message = "Correct email format required")
    @Size(max=200)
    private String email;
}
