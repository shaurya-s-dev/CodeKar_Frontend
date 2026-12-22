package com.codekar.backend.service;

import com.codekar.backend.dto.submission.CreateSubmissionDTO;
import com.codekar.backend.dto.submission.SubmissionListItemDTO;
import com.codekar.backend.dto.submission.SubmissionResponseDTO;
import com.codekar.backend.entity.ProblemEntity;
import com.codekar.backend.entity.SubmissionEntity;
import com.codekar.backend.entity.UserEntity;
import com.codekar.backend.enums.Verdict;
import com.codekar.backend.exception.ResourceNotFoundException;
import com.codekar.backend.repository.ProblemRepository;
import com.codekar.backend.repository.SubmissionRepository;
import com.codekar.backend.repository.UserRepository;
import lombok.AllArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

@Service
@AllArgsConstructor
public class SubmissionService {

    private final UserRepository userRepository;
    private final SubmissionRepository submissionRepository;
    private final ProblemRepository problemRepository;
    private UserEntity currentUser() {
        var auth = org.springframework.security.core.context.SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || !auth.isAuthenticated() || auth instanceof org.springframework.security.authentication.AnonymousAuthenticationToken)
            throw new org.springframework.security.access.AccessDeniedException("Login required");
        var user = userRepository.findByUsername(auth.getName());
        if (user == null) throw new ResourceNotFoundException("Account unavailable");
        return user;
    }

    public List<SubmissionListItemDTO> getMySubmissions() {

        UserEntity user = currentUser();

        List<SubmissionEntity> list = submissionRepository.findByUserEntity(user);

        List<SubmissionListItemDTO> mySubmissionsListDTO = new ArrayList<>();

        for(SubmissionEntity submissionEntity : list){
            mySubmissionsListDTO
                    .add(SubmissionListItemDTO.builder()
                            .id(submissionEntity.getId())
                            .language(submissionEntity.getLanguage())
                            .verdict(submissionEntity.getVerdict())
                            .timeMs(submissionEntity.getRuntimeMs())
                            .memoryMs(submissionEntity.getMemoryKb())
                            .createdAt(submissionEntity.getCreatedAt())
                            .build());
        }

        return mySubmissionsListDTO;
    }

    public CreateSubmissionDTO createSubmission(CreateSubmissionDTO createSubmissionDTO , String slug) {
        return store(createSubmissionDTO, slug, Verdict.PENDING);
    }

    public CreateSubmissionDTO store(CreateSubmissionDTO createSubmissionDTO, String slug, Verdict verdict) {
        ProblemEntity problem = problemRepository.findBySlug(slug)
                .orElseThrow(() -> new ResourceNotFoundException("Problem with the slug " + slug + " does not exists"));
        UserEntity user = currentUser();

        SubmissionEntity submissionEntity = SubmissionEntity.builder()
                .userEntity(user)
                .problemEntity(problem)
                .language(createSubmissionDTO.getLanguage())
                .code(createSubmissionDTO.getCode())
                .verdict(verdict)


                .createdAt(LocalDateTime.now())
                .build();
        submissionRepository.save(submissionEntity);
        return CreateSubmissionDTO.builder()
                .language(submissionEntity.getLanguage())
                .code(submissionEntity.getCode())
                .build();
    }

    @org.springframework.transaction.annotation.Transactional(readOnly=true)
    public SubmissionResponseDTO getById(Long id) {


        UserEntity user = currentUser();

        SubmissionEntity submissionEntity = submissionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Submission with id " + id + " does not exists"));

        if(!Objects.equals(user.getId(), submissionEntity.getUserEntity().getId())){
            throw new ResourceNotFoundException("Submission not found with id: " + id);
        }
        return SubmissionResponseDTO.builder()
                .id(submissionEntity.getId())
                .problemSlug(submissionEntity.getProblemEntity().getSlug())
                .language(submissionEntity.getLanguage())
                .code(submissionEntity.getCode())
                .verdict(submissionEntity.getVerdict())
                .runtimeMs(submissionEntity.getRuntimeMs())
                .memoryKb(submissionEntity.getMemoryKb())
                .createdAt(submissionEntity.getCreatedAt()).build();

    }
}
