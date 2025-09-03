package com.quizserver.quizserver.controller;

import com.quizserver.quizserver.entities.User;
import com.quizserver.quizserver.repository.UserRepository;
import com.quizserver.quizserver.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("api/auth")
@CrossOrigin(origins = "http://localhost:4200")
public class UserController {
    @Autowired
    private UserService userService;

    @PostMapping("/sign-up")
    public ResponseEntity<?> signUpUser(@RequestBody User user) {
        if(userService.hasUserWithEmail(user.getEmail())) {
            return new ResponseEntity<>("User already exists", HttpStatus.NOT_ACCEPTABLE);
        }

        User createUser = userService.createUser(user);
        if(createUser == null) {
            return new ResponseEntity<> ("User not created", HttpStatus.NOT_ACCEPTABLE);
        }

        return new ResponseEntity<>(createUser, HttpStatus.OK);
    }

    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody User user) {
        User loginUser = userService.loginUser(user);

        if(loginUser == null) {
            return new ResponseEntity<>("Wrong Credentials", HttpStatus.NOT_ACCEPTABLE);
        }
        return new ResponseEntity<>(loginUser, HttpStatus.OK);
    }
}
