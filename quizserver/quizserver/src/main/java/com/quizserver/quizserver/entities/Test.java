package com.quizserver.quizserver.entities;


import com.quizserver.quizserver.dto.TestDTO;
import jakarta.persistence.*;
import lombok.Data;

import java.util.List;

@Entity
@Data
public class Test {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    private String description;

    private Long time;

    @OneToMany( mappedBy = "test", cascade = CascadeType.ALL)
    private List<Question> questions;

    public TestDTO getDTO() {
        TestDTO dto = new TestDTO();
        dto.setId(id);
        dto.setTitle(title);
        dto.setDescription(description);
        dto.setTime(time);

        return dto;
    }
}
