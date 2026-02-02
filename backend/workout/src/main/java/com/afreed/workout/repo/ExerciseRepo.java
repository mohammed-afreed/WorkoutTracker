package com.afreed.workout.repo;

import org.springframework.data.jpa.repository.JpaRepository;

import com.afreed.workout.model.Exercise;

public interface ExerciseRepo extends JpaRepository<Exercise,Long>{
    
}
