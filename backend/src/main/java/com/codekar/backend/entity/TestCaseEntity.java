package com.codekar.backend.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.ColumnDefault;
import org.hibernate.tool.schema.internal.ColumnDefinitions;

@Entity
@Builder
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class TestCaseEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    //many to one because ek problem ke bhot saare testcases ho skte hai !! and optional = false se yeh hoga ki bina problem id ke test case create nhi kr paoge i.e database me store nhi kar paoge!
    @ManyToOne(fetch = FetchType.LAZY , optional = false)
    @JoinColumn(name="problem_id" , nullable = false)
    private ProblemEntity problemEntity;

    @Column(columnDefinition = "TEXT" , nullable = false , name = "input")
    private String input;

    @Column(columnDefinition = "TEXT" , nullable = false , name = "expected_output")
    private String expectedOutput;

    @Column(name = "is_sample" , nullable = false)
    private Boolean isSample = false;

    @Column(name = "order_no" , nullable = false)
    private Integer orderNo;

}
