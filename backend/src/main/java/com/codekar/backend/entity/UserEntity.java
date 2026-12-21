package com.codekar.backend.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import org.springframework.cglib.core.Local;

import java.time.LocalDateTime;
import java.util.Date;

@Entity
@Table(name="users")
@Getter
@Setter
public class UserEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name="username" , unique = true , nullable = false)
    private String username;

    @Column(name = "email" , unique = true , nullable = false)
    private String email;

    @Column(name="pass_hash" , nullable = false)
    @com.fasterxml.jackson.annotation.JsonIgnore
    private String password;

    @Column(name="createdAt" , nullable = false)
    private LocalDateTime createdAt;

    @Column(name = "rating" , nullable = false)
    private double rating = 1200;

    //FUTURE INTEGRATION : private String rank;

    @PrePersist
    void onCreate(){
        createdAt = LocalDateTime.now();
    }
}
