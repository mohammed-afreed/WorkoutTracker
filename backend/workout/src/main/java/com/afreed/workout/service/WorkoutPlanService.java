package com.afreed.workout.service;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
// import java.util.stream.Collectors;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

// import com.afreed.workout.model.Exercise;
import com.afreed.workout.model.User;
import com.afreed.workout.model.WorkoutExercise;
// import com.afreed.workout.model.WorkoutExercise;
import com.afreed.workout.model.WorkoutPlan;
// import com.afreed.workout.repo.ExerciseRepo;
// import com.afreed.workout.repo.WorkoutExerciseRepo;
import com.afreed.workout.repo.WorkoutPlanRepo;

@Service
public class WorkoutPlanService {

    @Autowired
    private WorkoutPlanRepo workoutPlanRepository;

    // @Autowired
    // private WorkoutExerciseRepo workoutExerciseRepository;

    public WorkoutPlan saveWorkoutPlan(WorkoutPlan plan) {
        return workoutPlanRepository.save(plan); // cascade saves exercises too
    }

    public List<WorkoutPlan> getWorkoutsByUser(User user) {
        return workoutPlanRepository.findByUser(user);
    }

    public WorkoutPlan updateWorkoutPlan(Long id, WorkoutPlan updatedPlan) {
        WorkoutPlan existing = workoutPlanRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Workout not found"));

        existing.setName(updatedPlan.getName());
        existing.setDate(updatedPlan.getDate());
        existing.setComments(updatedPlan.getComments());

        // Remove old exercises
        existing.getExercises().clear();

        // Add new exercises
        if(updatedPlan.getExercises() != null){
            updatedPlan.getExercises().forEach(e -> e.setWorkoutPlan(existing));
            existing.getExercises().addAll(updatedPlan.getExercises());
        }

        return workoutPlanRepository.save(existing);
    }

    public boolean deleteWorkoutPlan(Long id) {
        if(workoutPlanRepository.existsById(id)){
            workoutPlanRepository.deleteById(id);
            return true;
        }
        return false;
    }
    public Map<String,Object> getReport(User user)
    {
        List<WorkoutPlan> list=workoutPlanRepository.findByUser(user);
        Integer totalWorkouts=list.size();
        Long totalExercises=0L;
        Long totalSets=0L;
        Long totalReps=0L;
        double totalWeights=0L;
        LocalDate lastWorkouDate=null;
        
        for (WorkoutPlan wp : list) {
            if (wp.getDate() != null) {
                if (lastWorkouDate == null || wp.getDate().isAfter(lastWorkouDate)) {
                    lastWorkouDate = wp.getDate();
                }
            }

            if (wp.getExercises() != null) {
                totalExercises += wp.getExercises().size();
                for (WorkoutExercise ex : wp.getExercises()) {
                    totalSets += ex.getSets();
                    totalReps += ex.getReps();
                    totalWeights += ex.getWeight() * ex.getSets();
                }
            }
        }

        Map<String,Object> ans=new HashMap<>();
        ans.put("user",user.getUserName());
        ans.put("totalWorkouts",totalWorkouts);
        ans.put("totalExercises",totalExercises);
        ans.put("totalsets",totalSets);
        ans.put("totalreps",totalReps);
        ans.put("totalWeights",totalWeights);
        ans.put("lastWorkoutDate",lastWorkouDate);
        return ans;

    }
}
