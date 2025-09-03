package com.quizserver.quizserver.entities;

import com.quizserver.quizserver.dto.TestResultDTO;
import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class TestResult {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private int totalQuestions;

    private int correctAnswers;

    private double percentage;

    @ManyToOne
    @JoinColumn(name = "test_id")
    private Test test;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;

    public TestResultDTO getTestResultDTO() {
        TestResultDTO testResultDTO = new TestResultDTO();
        testResultDTO.setId(this.id);
        testResultDTO.setTotalQuestions(this.totalQuestions);
        testResultDTO.setCorrectAnswers(this.correctAnswers);
        testResultDTO.setPercentage(this.percentage);
        testResultDTO.setTestName(test.getTitle());
        testResultDTO.setUserName(user.getName());
        return testResultDTO;
    }
}
