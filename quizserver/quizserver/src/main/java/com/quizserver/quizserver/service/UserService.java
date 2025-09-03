package com.quizserver.quizserver.service;

import com.quizserver.quizserver.entities.User;

public interface UserService {

    User createUser(User user);

    Boolean hasUserWithEmail(String email);

    User loginUser(User user);
}
