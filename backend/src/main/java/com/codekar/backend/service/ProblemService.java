package com.codekar.backend.service;

import com.codekar.backend.dto.problem.CreateProblemRequestDTO;
import com.codekar.backend.dto.problem.ProblemListResponseDTO;
import com.codekar.backend.dto.problem.ProblemResponseDTO;
import com.codekar.backend.entity.ProblemEntity;
import com.codekar.backend.exception.ResourceNotFoundException;
import com.codekar.backend.repository.ProblemRepository;
import jakarta.transaction.Transactional;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class ProblemService {
    private final ProblemRepository problemRepository;

    ProblemService(ProblemRepository problemRepository){
        this.problemRepository = problemRepository;
    }

    public List<ProblemListResponseDTO> getProblemList() {
        List<ProblemEntity> problemEntityList= problemRepository.findAll();
        List<ProblemListResponseDTO> problemListResponseDTOList = new ArrayList<>();
        for(ProblemEntity problemEntity : problemEntityList){
            problemListResponseDTOList.add(new ProblemListResponseDTO(problemEntity.getId() , problemEntity.getTitle() , problemEntity.getSlug() , problemEntity.getDifficulty()));
        }

        return problemListResponseDTOList;
    }

    public ProblemResponseDTO createProblem(@Valid CreateProblemRequestDTO createProblemRequestDTO) {

        //check if problem with same slug exists

        if(problemRepository.existsBySlug(getSlug(createProblemRequestDTO.getTitle()))){
            throw new ResponseStatusException(HttpStatus.CONFLICT , "problem with slug already exists");
        }

        //saving problem in database

        ProblemEntity problemEntity = new ProblemEntity();
        problemEntity.setTitle(createProblemRequestDTO.getTitle());
        problemEntity.setSlug(getSlug(createProblemRequestDTO.getTitle()));
        problemEntity.setDifficulty(createProblemRequestDTO.getDifficulty());
        problemEntity.setTimeLimitMs(createProblemRequestDTO.getTimeLimitMs());
        problemEntity.setMemoryLimitMb(createProblemRequestDTO.getMemoryLimitMb());
        problemEntity.setStatement(createProblemRequestDTO.getStatement());

        problemRepository.save(problemEntity);

        return new ProblemResponseDTO(problemEntity.getId() , problemEntity.getTitle() ,problemEntity.getSlug() , problemEntity.getStatement() , problemEntity.getDifficulty() , problemEntity.getTimeLimitMs() , problemEntity.getMemoryLimitMb() , problemEntity.getCreatedAt());

    }

    private String getSlug(String title) {
        String slug = title.trim()
                .toLowerCase()
                .replaceAll("[^a-z0-9\\s-]", "") // Special characters hatao (?, !, etc.)
                .replaceAll("\\s+", "-")         // Spaces ko hyphen (-) banao
                .replaceAll("-+", "-");          // Multiple hyphens ko ek karo

        return slug;
    }

    public ProblemResponseDTO getProblem(String slug) {
        Optional<ProblemEntity> pe = problemRepository.findBySlug(slug);
        ProblemResponseDTO problemResponse = null;
        if(pe.isPresent()){
            problemResponse = new ProblemResponseDTO(pe.get().getId() , pe.get().getTitle() , pe.get().getSlug() , pe.get().getStatement() , pe.get().getDifficulty() , pe.get().getTimeLimitMs() , pe.get().getMemoryLimitMb() , pe.get().getCreatedAt());
        }
        return problemResponse;
    }

    @Transactional
    public void deleteProblem(String slug) {
        //check if problem with the slug exists
        ProblemEntity problemEntity = problemRepository.findBySlug(slug).orElseThrow(() -> new ResourceNotFoundException("Problem with slug " + slug +" does not exists"));
        problemRepository.delete(problemEntity);
    }
}
