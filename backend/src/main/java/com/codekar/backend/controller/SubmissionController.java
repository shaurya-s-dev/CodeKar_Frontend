package com.codekar.backend.controller;

import com.codekar.backend.dto.submission.CreateSubmissionDTO;
import com.codekar.backend.dto.submission.SubmissionListItemDTO;
import com.codekar.backend.dto.submission.SubmissionResponseDTO;
import com.codekar.backend.repository.ProblemRepository;
import com.codekar.backend.repository.SubmissionRepository;
import com.codekar.backend.service.SubmissionService;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("api/")
@AllArgsConstructor
public class SubmissionController {
    private final ProblemRepository problemRepository;
    private final SubmissionRepository submissionRepository;
    private final SubmissionService submissionService;

    @GetMapping("/users/me/submissions")
    ResponseEntity<List<SubmissionListItemDTO>> getMySubmissions(){
        return new ResponseEntity<>(submissionService.getMySubmissions() , HttpStatus.OK);
    }

    @PostMapping("problems/{slug}/submissions")
    ResponseEntity<CreateSubmissionDTO> createSubmission(@PathVariable String slug , @jakarta.validation.Valid @RequestBody CreateSubmissionDTO createSubmissionDTO){
        return new ResponseEntity<>(submissionService.createSubmission(createSubmissionDTO , slug) , HttpStatus.CREATED);
    }

    @GetMapping("submissions/{id}")
    ResponseEntity<SubmissionResponseDTO> getSubmissionById(@PathVariable Long id){
        return new ResponseEntity<>(submissionService.getById(id) , HttpStatus.OK);
    }

}
