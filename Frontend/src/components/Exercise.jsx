import React, { useState, useEffect } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

// MUI Components
import {
  Container,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,
  Box,
  Button,
} from "@mui/material";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";

const Exercise = () => {
  const navigate = useNavigate();
  const [exerciseData, setExerciseData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchExercises = async () => {
      try {
        const res = await api.get("/exercise", { withCredentials: true });
        setExerciseData(res.data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };
    fetchExercises();
  }, []);

  return (
    <Container maxWidth="md" sx={{ mt: 6 }}>
      <Box
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        mb={3}
      >
        <Typography variant="h4" fontWeight="bold" color="primary">
          <FitnessCenterIcon sx={{ mr: 1, verticalAlign: "middle" }} />
          Exercise List
        </Typography>
        <Button
          variant="contained"
          color="secondary"
          onClick={() => navigate("/add-exercise")}
        >
          Add Exercise
        </Button>
      </Box>

      {loading ? (
        <Box display="flex" justifyContent="center" mt={5}>
          <CircularProgress color="primary" />
        </Box>
      ) : exerciseData.length === 0 ? (
        <Typography variant="body1" color="text.secondary" align="center">
          No exercises found. Add some workouts!
        </Typography>
      ) : (
        <TableContainer
          component={Paper}
          elevation={4}
          sx={{ borderRadius: 3, overflow: "hidden" }}
        >
          <Table>
            <TableHead sx={{ backgroundColor: "#1976d2" }}>
              <TableRow>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                  Name
                </TableCell>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                  Description
                </TableCell>
                <TableCell sx={{ color: "white", fontWeight: "bold" }}>
                  Category
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {exerciseData.map((ex) => (
                <TableRow
                  key={ex.id}
                  hover
                  sx={{
                    "&:hover": { backgroundColor: "#f5f5f5" },
                    transition: "0.2s",
                  }}
                >
                  <TableCell>{ex.name}</TableCell>
                  <TableCell>{ex.description}</TableCell>
                  <TableCell>{ex.category}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Container>
  );
};

export default Exercise;
