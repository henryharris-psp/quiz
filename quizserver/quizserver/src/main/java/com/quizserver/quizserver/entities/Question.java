package com.quizserver.quizserver.entities;

import com.quizserver.quizserver.dto.QuestionDTO;
import com.quizserver.quizserver.dto.TestDTO;
import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Question {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String question;

    private String optionA;

    private String optionB;

    private String optionC;

    private String optionD;

    private String correctOption;

    @ManyToOne
    @JoinColumn(name = "test_id")
    private Test test;

    public QuestionDTO questionDTO() {
        QuestionDTO questionDTO = new QuestionDTO();

        questionDTO.setId(id);
        questionDTO.setQuestion(question);
        questionDTO.setOptionA(optionA);
        questionDTO.setOptionB(optionB);
        questionDTO.setOptionC(optionC);
        questionDTO.setOptionD(optionD);
        questionDTO.setCorrectOption(correctOption);

        return questionDTO;
    }
}
