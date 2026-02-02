package com.afreed.workout.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.afreed.workout.model.User;
import com.afreed.workout.repo.UserRepo;
import com.afreed.workout.security.JwtUtil;

@Service
public class UserService {
    @Autowired 
    UserRepo repo;

    @Autowired
    JwtUtil jwtUtil;

    public User sendDetails(User user)
    {
        return repo.save(user);
    }

    // public String loginAndGetToken(String email, String password) {
    //     return repo.findByUserName(email)
    //     .filter(u -> u.getPassword().equals(password))
    //     .map(u -> jwtUtil.generateToken(u.getUserName()))
    //     .orElse(null);
    // }   
    public String loginAndGetToken(String email, String password) {
    return repo.findByEmail(email)
            .filter(u -> u.getPassword().equals(password))
            .map(u -> jwtUtil.generateToken(u.getEmail()))
            .orElse(null);
}



}
