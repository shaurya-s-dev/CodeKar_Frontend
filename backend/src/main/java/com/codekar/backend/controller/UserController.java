package com.codekar.backend.controller;

import com.codekar.backend.entity.UserEntity;
import com.codekar.backend.service.UserService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/test/user")
public class UserController {

    private final UserService userService;

    UserController(UserService userService){
        this.userService = userService;
    }

    @GetMapping
    List<UserEntity> getUsers(){
        List<UserEntity> users = userService.getUsers();
        return users;
    }
}
