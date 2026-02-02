package com.afreed.workout.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.afreed.workout.model.Exercise;
import com.afreed.workout.repo.ExerciseRepo;

@Service
public class ExerciseService {

    @Autowired
    private ExerciseRepo repo;
    public List<Exercise> getExercises() {
        return repo.findAll();
    }

    public Exercise addExercises(Exercise exercise) {
        return repo.save(exercise);
    }

     public Exercise getExerciseById(int id) {
        return repo.findById((long) id).orElse(null);
    }
    
}
