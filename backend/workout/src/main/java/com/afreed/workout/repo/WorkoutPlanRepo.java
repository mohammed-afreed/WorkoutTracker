package com.afreed.workout.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.afreed.workout.model.User;
import com.afreed.workout.model.WorkoutPlan;
import java.util.List;


@Repository
public interface  WorkoutPlanRepo  extends JpaRepository<WorkoutPlan,Long>{
    List<WorkoutPlan> findByUser(User user);
}
