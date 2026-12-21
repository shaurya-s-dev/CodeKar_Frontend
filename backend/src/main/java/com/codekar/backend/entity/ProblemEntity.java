package com.codekar.backend.entity;

import com.codekar.backend.enums.Difficulty;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;
import org.springframework.web.servlet.tags.form.TextareaTag;

import java.time.LocalDateTime;

@Getter
@Entity
@Setter
public class ProblemEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "`Problem Tittle`" , length = 200)
    private String title;

    @Column(name = "slug" , nullable = false , length = 220)
    private String slug;

    @Column(name = "statement" , nullable = false , columnDefinition = "TEXT")
    private String statement;

    //columnDefinition yeh karta hai ki normally koi bhi string ko JPA/Hibernate Database me varchar bana ke save karta hai jiski length 255 characters ki hoti hai but PS ko bhot bada ho skta hai toh error na aaye store karte time isliye columnDefinition ko "TEXT" krna padta ha!

    @Enumerated(EnumType.STRING)
    @Column(name = "difficulty" , nullable = false , columnDefinition = "TEXT")
    private Difficulty difficulty;

    @Column(name = "timeLimitMs" , nullable = false)
    private Integer timeLimitMs;

    @Column(name = "memoryLimitMs" , nullable = false)
    private Integer memoryLimitMb;

    @Column(name = "createdAt")
    private LocalDateTime createdAt;

    @PrePersist
    void onCreate(){
        createdAt = LocalDateTime.now();
    }
}
