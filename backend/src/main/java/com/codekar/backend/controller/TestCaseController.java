package com.codekar.backend.controller;

import com.codekar.backend.dto.testcase.AdminTestCaseResponseDTO;
import com.codekar.backend.dto.testcase.CreateTestCaseDTO;
import com.codekar.backend.service.TestCaseService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("api/problems/{slug}/test-cases")
public class TestCaseController {
    private final TestCaseService testCaseService;

    TestCaseController(TestCaseService testCaseService){
        this.testCaseService = testCaseService;
    }

    @PostMapping
    ResponseEntity<AdminTestCaseResponseDTO> createTestCase(@Valid @RequestBody CreateTestCaseDTO createTestCaseDTO , @PathVariable String slug){
        AdminTestCaseResponseDTO adminTestCaseResponseDTO = testCaseService.createTestCase(createTestCaseDTO , slug);
        return new ResponseEntity<>(adminTestCaseResponseDTO, HttpStatus.OK);
    }

    @PutMapping("/{id}")
    ResponseEntity<AdminTestCaseResponseDTO> updateTestCase(@Valid @RequestBody CreateTestCaseDTO createTestCaseDTO , @PathVariable Long id , @PathVariable String slug){
        return new ResponseEntity<>(testCaseService.updateTestCase(createTestCaseDTO , slug , id) , HttpStatus.OK);
    }

    @DeleteMapping("/{id}")
    ResponseEntity<String> deleteTestCase(@PathVariable String slug , @PathVariable Long id){
        testCaseService.deleteTestCase(slug , id);
        return new ResponseEntity<>("Deleted" , HttpStatus.NO_CONTENT);
    }

    @GetMapping
    ResponseEntity<List<AdminTestCaseResponseDTO>> getAllTestCase(@PathVariable String slug){
        List<AdminTestCaseResponseDTO> allTestCases = testCaseService.getAllTestCase(slug);
        return new ResponseEntity<>(allTestCases , HttpStatus.OK);
    }

}
