package com.afreed.workout.controller;

import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import com.afreed.workout.model.User;
import com.afreed.workout.model.WorkoutPlan;
import com.afreed.workout.repo.UserRepo;
import com.afreed.workout.security.JwtUtil;
import com.afreed.workout.service.WorkoutPlanService;

@RestController
@RequestMapping("/workouts")
public class WorkoutController {

    @Autowired
    private WorkoutPlanService workoutPlanService;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private UserRepo userRepo;

    // CREATE
    @PostMapping
    public ResponseEntity<WorkoutPlan> addWorkoutPlan(@RequestBody WorkoutPlan workoutPlan,
                                                      @AuthenticationPrincipal User user) {
        workoutPlan.setUser(user);
        // link exercises to plan
        if(workoutPlan.getExercises() != null){
            workoutPlan.getExercises().forEach(e -> e.setWorkoutPlan(workoutPlan));
        }
        WorkoutPlan savedPlan = workoutPlanService.saveWorkoutPlan(workoutPlan);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedPlan);
    }

    // GET all workouts for user
    @GetMapping
    public ResponseEntity<List<WorkoutPlan>> getWorkoutPlans(@AuthenticationPrincipal User user) {
        List<WorkoutPlan> plans = workoutPlanService.getWorkoutsByUser(user);
        return ResponseEntity.ok(plans);
    }

    // UPDATE workout
    @PutMapping("/{id}")
    public ResponseEntity<WorkoutPlan> editWorkoutPlan(@PathVariable Long id,
                                                       @RequestBody WorkoutPlan updatedPlan) {
        WorkoutPlan savedPlan = workoutPlanService.updateWorkoutPlan(id, updatedPlan);
        return ResponseEntity.ok(savedPlan);
    }

    // DELETE workout
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteWorkoutPlan(@PathVariable Long id) {
        boolean deleted = workoutPlanService.deleteWorkoutPlan(id);
        if(deleted) return ResponseEntity.ok().build();
        else return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Workout not found");
    }

    // GET user report
    @GetMapping("/report")
    public ResponseEntity<?> getReport(@RequestHeader("Authorization") String authHeader) {
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                                 .body("Missing or invalid Authorization header");
        }

        String token = authHeader.substring(7); // remove "Bearer "
        String username = jwtUtil.extractUsername(token);

        Optional<User> optionalUser = userRepo.findByUserName(username); // use java.util.Optional
        if (optionalUser.isEmpty()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                                 .body("User not found / not logged in");
        }

        User user = optionalUser.get();
        Map<String, Object> report = workoutPlanService.getReport(user);
        return ResponseEntity.ok(report);
    }
}
