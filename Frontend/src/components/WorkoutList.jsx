import React, { useEffect, useState } from "react";
import api from "../api/axios";
import { Card, CardContent, Typography, Button } from "@mui/material";

const WorkoutList = () => {
  const [workouts, setWorkouts] = useState([]);

  useEffect(() => {
    api.get("/workouts").then((res) => setWorkouts(res.data));
  }, []);

  return (
    <div className="p-4 grid gap-3">
      {workouts.map((plan) => (
        <Card key={plan.id}>
          <CardContent>
            <Typography variant="h6">{plan.name}</Typography>
            <Typography>Date: {plan.date}</Typography>
            <Typography>Comments: {plan.comments}</Typography>
            <Typography>
              Exercises: {plan.exercises?.length || 0}
            </Typography>
            <Button
              color="error"
              onClick={() =>
                api.delete(`/workouts/${plan.id}`).then(() =>
                  setWorkouts(workouts.filter((w) => w.id !== plan.id))
                )
              }
            >
              Delete
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default WorkoutList;
