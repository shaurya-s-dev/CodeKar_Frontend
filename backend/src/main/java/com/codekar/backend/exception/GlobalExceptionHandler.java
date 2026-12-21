package com.codekar.backend.exception;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ErrorResponseDTO> handleNotFound(ResourceNotFoundException ex){
    ErrorResponseDTO errorResponseDTO = ErrorResponseDTO.builder()
            .timeStamp(LocalDateTime.now())
            .status(HttpStatus.NOT_FOUND.value())
            .error(HttpStatus.NOT_FOUND.getReasonPhrase())
            .message("Request could not be completed")
            .build();
    return new ResponseEntity<>(errorResponseDTO , HttpStatus.NOT_FOUND);
    }

    @ExceptionHandler(DuplicateResourceException.class)
    public ResponseEntity<ErrorResponseDTO> handleConflict(DuplicateResourceException ex){
        ErrorResponseDTO errorResponseDTO = ErrorResponseDTO.builder()
                .timeStamp(LocalDateTime.now())
                .status(HttpStatus.CONFLICT.value())
                .error(HttpStatus.CONFLICT.getReasonPhrase())
                .message("Request could not be completed")
                .build();
        return new ResponseEntity<>(errorResponseDTO , HttpStatus.CONFLICT);
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ErrorResponseDTO> handleValidationError(MethodArgumentNotValidException ex){
        Map<String , String> errors = new HashMap<>();
        for(FieldError fieldError : ex.getBindingResult().getFieldErrors()){
            errors.put(fieldError.getField() , fieldError.getDefaultMessage());
        }

        ErrorResponseDTO errorResponseDTO = ErrorResponseDTO.builder()
                .timeStamp(LocalDateTime.now())
                .status(HttpStatus.BAD_REQUEST.value())
                .error(HttpStatus.BAD_REQUEST.getReasonPhrase())
                .message("Request could not be completed")
                .validationErrors(errors)
                .build();
        return new ResponseEntity<>(errorResponseDTO , HttpStatus.BAD_REQUEST);
    }

    //FALLBACK - Unchecked exceptions ke liye

    @ExceptionHandler(org.springframework.security.core.AuthenticationException.class)
    public ResponseEntity<Void> loginFailure() { return ResponseEntity.status(401).build(); }

    @ExceptionHandler(org.springframework.web.server.ResponseStatusException.class)
    public ResponseEntity<Void> status(org.springframework.web.server.ResponseStatusException e) {
        return ResponseEntity.status(e.getStatusCode()).build();
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ErrorResponseDTO> handleGenericException(Exception ex){
        ErrorResponseDTO errorResponseDTO = ErrorResponseDTO.builder()
                .timeStamp(LocalDateTime.now())
                .status(HttpStatus.INTERNAL_SERVER_ERROR.value())
                .error(HttpStatus.INTERNAL_SERVER_ERROR.getReasonPhrase())
                .message("Request could not be completed")
                .build();

        return new ResponseEntity<>(errorResponseDTO , HttpStatus.INTERNAL_SERVER_ERROR);
    }
}
