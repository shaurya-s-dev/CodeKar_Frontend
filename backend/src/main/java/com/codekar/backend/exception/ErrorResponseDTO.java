package com.codekar.backend.exception;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.Map;

@Data
@Builder
public class ErrorResponseDTO {

    //error generate kis time hua tha vo time
    private LocalDateTime timeStamp;

    //error ka status
    private int status;

    //error hai kya ek short response
    private String error;

    //error ka details i,e complete message
    private String message;

    //@Valid me kisi bhi field me hota hai vo same error deta hai pr isme hum store kareinge ki exact konsi field me error aaya hai jisse frontend ko pata lage and better exception handling kar paaye frontend
    private Map<String , String > validationErrors;
}
