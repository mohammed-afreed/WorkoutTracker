package com.afreed.workout.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.afreed.workout.model.WorkoutExercise;

@Repository
public interface WorkoutExerciseRepo extends JpaRepository<WorkoutExercise,Long>{
    
}
