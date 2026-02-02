package com.afreed.workout.controller;

import org.springframework.web.bind.annotation.RestController;

import com.afreed.workout.model.Exercise;
import com.afreed.workout.service.ExerciseService;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;


@RestController
// @RequestMapping("/api")
public class ExerciseController {

    @GetMapping("/workout")
    public String welcome()
    {
        return "hey";
    }
    @Autowired
    private ExerciseService service;
    @GetMapping("/exercise")
    public ResponseEntity<List<Exercise>> getExercises()
    {
        return new ResponseEntity<>(service.getExercises(),HttpStatus.OK);
    }
    @PostMapping("/exercise")
    public ResponseEntity<?> addExercises(@RequestBody Exercise exercise)
    {
        return new ResponseEntity<>(service.addExercises(exercise),HttpStatus.CREATED);
    }

    @GetMapping("/exercise/{id}")
    public ResponseEntity<?> getExerciseById(@PathVariable int id)
    {
        Exercise exercise=service.getExerciseById(id);
        if(exercise!=null)
        return new ResponseEntity<>(exercise,HttpStatus.OK);
        else
        return ResponseEntity.status(404).body("User not found");
    }
}
