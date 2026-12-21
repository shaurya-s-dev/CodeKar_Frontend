package com.codekar.backend.service;

import com.codekar.backend.entity.UserEntity;
import com.codekar.backend.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class UserService {

    private final UserRepository userRepository;

    UserService(UserRepository userRepository){
        this.userRepository = userRepository;
    }

    public List<UserEntity> getUsers() {
        List<UserEntity> userEnitities =  userRepository.findAll();

//        ArrayList<UserResponseDTO> users = new ArrayList<>();
//
//        for(UserEntity userEntity : userEnitities){
//            users.add(new UserResponseDTO(userEntity.getId() , userEntity.getEmail() , userEntity.getUsername() , userEntity.getRating()));
//        }

        return userEnitities;
    }
}
