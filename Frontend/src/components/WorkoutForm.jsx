import React, { useState, useEffect } from "react";
import api from "../api/axios";
import { Button, TextField, MenuItem, Typography } from "@mui/material";

const WorkoutForm = () => {
  const [form, setForm] = useState({
    name: "",
    date: "",
    comments: "",
    exercises: [],
  });

  const [availableExercises, setAvailableExercises] = useState([]);

  // Fetch all existing exercises from backend
  useEffect(() => {
    api.get("/exercise").then((res) => setAvailableExercises(res.data));
  }, []);

  // Add a new exercise row
  const addExercise = () => {
    setForm({
      ...form,
      exercises: [...form.exercises, { exerciseId: "", sets: "", reps: "", weight: "" }],
    });
  };

  // Handle form field change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle change for exercises
  const handleExerciseChange = (index, field, value) => {
    const updated = [...form.exercises];
    updated[index][field] = value;
    setForm({ ...form, exercises: updated });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    api.post("/workouts", form).then(() => {
      alert("Workout Plan Created!");
      setForm({ name: "", date: "", comments: "", exercises: [] });
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <Typography variant="h5">Create New Workout Plan</Typography>

      <form onSubmit={handleSubmit}>
        <TextField
          fullWidth
          label="Workout Name"
          name="name"
          value={form.name}
          onChange={handleChange}
          margin="normal"
        />

        <TextField
          fullWidth
          label="Date"
          name="date"
          type="date"
          value={form.date}
          onChange={handleChange}
          margin="normal"
          InputLabelProps={{ shrink: true }}
        />

        <TextField
          fullWidth
          label="Comments"
          name="comments"
          value={form.comments}
          onChange={handleChange}
          margin="normal"
        />

        <Typography variant="h6" sx={{ mt: 3 }}>
          Add Exercises
        </Typography>

        {form.exercises.map((ex, index) => (
          <div key={index} style={{ marginBottom: "15px" }}>
            <TextField
              select
              label="Exercise"
              value={ex.exerciseId}
              onChange={(e) => handleExerciseChange(index, "exerciseId", e.target.value)}
              sx={{ mr: 2, width: "200px" }}
            >
              {availableExercises.map((exercise) => (
                <MenuItem key={exercise.id} value={exercise.id}>
                  {exercise.name}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              label="Sets"
              type="number"
              value={ex.sets}
              onChange={(e) => handleExerciseChange(index, "sets", e.target.value)}
              sx={{ mr: 2, width: "100px" }}
            />
            <TextField
              label="Reps"
              type="number"
              value={ex.reps}
              onChange={(e) => handleExerciseChange(index, "reps", e.target.value)}
              sx={{ mr: 2, width: "100px" }}
            />
            <TextField
              label="Weight (kg)"
              type="number"
              value={ex.weight}
              onChange={(e) => handleExerciseChange(index, "weight", e.target.value)}
              sx={{ width: "120px" }}
            />
          </div>
        ))}

        <Button variant="outlined" onClick={addExercise} sx={{ mt: 2 }}>
          + Add Exercise
        </Button>

        <br />
        <Button variant="contained" type="submit" sx={{ mt: 3 }}>
          Save Workout
        </Button>
      </form>
    </div>
  );
};

export default WorkoutForm;
