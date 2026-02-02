package com.afreed.workout.controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.afreed.workout.model.User;
import com.afreed.workout.service.UserService;

import org.springframework.web.bind.annotation.PostMapping;
// import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;


// @CrossOrigin
@RestController
// @RequestMapping("/api")
public class UserController {
    @Autowired
    private UserService service;

    @GetMapping("/")
    public String Greeting()
    {
      return "Hi";
    }
    
    @PostMapping("/signup")
    public ResponseEntity<?> sendDetails(@RequestBody User user)
    {
       return  new ResponseEntity<>(service.sendDetails(user),HttpStatus.CREATED);
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> req) {
    String email = req.get("email");
    String password = req.get("password");

    String token = service.loginAndGetToken(email, password);
    if(token != null) {
        return ResponseEntity.ok(Map.of(
                "message", "Login successful",
                "token", token
            ));
    } else {
        return ResponseEntity.status(401).body("Invalid Credentials");
    }


  }

    
}
