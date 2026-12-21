package com.codekar.backend.controller;

import com.codekar.backend.dto.problem.CreateProblemRequestDTO;
import com.codekar.backend.dto.problem.ProblemListResponseDTO;
import com.codekar.backend.dto.problem.ProblemResponseDTO;
import com.codekar.backend.service.ProblemService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("api")
public class ProblemController {

    private final ProblemService problemService;

    ProblemController(ProblemService problemService){
        this.problemService = problemService;
    }

    @GetMapping("/problems")
    ResponseEntity<List<ProblemListResponseDTO>> getProblemList(){
        List<ProblemListResponseDTO> list = problemService.getProblemList();
        return new ResponseEntity<>(list , HttpStatus.OK);
    }

    @PostMapping("/problems")
    ResponseEntity<ProblemResponseDTO> createProblem(@Valid @RequestBody CreateProblemRequestDTO createProblemRequestDTO){
        ProblemResponseDTO problemResponse = problemService.createProblem(createProblemRequestDTO);
        return new ResponseEntity<>(problemResponse , HttpStatus.CREATED);
    }

    @GetMapping("/problems/{slug}")
    ResponseEntity<ProblemResponseDTO> getProblem(@PathVariable String slug){
        ProblemResponseDTO problemResponse= problemService.getProblem(slug);
        if(problemResponse == null) throw new ResponseStatusException(HttpStatus.NOT_FOUND , "problem with slug does not exists");

        return new ResponseEntity<>(problemResponse, HttpStatus.OK);
    }

    @DeleteMapping("/problems/{slug}")
    ResponseEntity<String> deleteProblem(@PathVariable String slug){
        problemService.deleteProblem(slug);
        return new ResponseEntity<>("Successfully Deleted the Problem" , HttpStatus.OK);
    }
    }
