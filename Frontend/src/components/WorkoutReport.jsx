import React, { useEffect, useState } from "react";
import api from "../api/axios";
import { Card, CardContent, Typography } from "@mui/material";

const WorkoutReport = () => {
  const [report, setReport] = useState(null);

  useEffect(() => {
    api.get("/workouts/report").then((res) => setReport(res.data));
  }, []);

  if (!report) return <p>Loading...</p>;

  return (
    <Card className="p-4 m-4">
      <CardContent>
        <Typography variant="h5">Workout Summary</Typography>
        <Typography>Total Workouts: {report.totalWorkouts}</Typography>
        <Typography>Total Exercises: {report.totalExercises}</Typography>
        <Typography>Total Sets: {report.totalSets}</Typography>
        <Typography>Total Reps: {report.totalReps}</Typography>
        <Typography>Total Weight: {report.totalWeightLifted}</Typography>
        <Typography>Last Workout: {report.lastWorkoutDate}</Typography>
      </CardContent>
    </Card>
  );
};

export default WorkoutReport;
