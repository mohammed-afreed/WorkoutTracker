import React, { useState } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Paper,
  Box,
  MenuItem,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";

const AddExercise = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
  });

  const [loading, setLoading] = useState(false);

  const categories = [
    "Strength",
    "Cardio",
    "Flexibility",
    "Balance",
    "Endurance",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/exercise", formData, { withCredentials: true });
      alert("Exercise added successfully!");
      navigate("/exercise");
    } catch (err) {
      console.error(err);
      alert("Failed to add exercise!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 8 }}>
      <Paper
        elevation={5}
        sx={{
          p: 4,
          borderRadius: 3,
          backgroundColor: "#fafafa",
        }}
      >
        <Box display="flex" alignItems="center" mb={3}>
          <AddCircleOutlineIcon color="primary" sx={{ mr: 1, fontSize: 30 }} />
          <Typography variant="h5" fontWeight="bold" color="primary">
            Add New Exercise
          </Typography>
        </Box>

        <form onSubmit={handleSubmit}>
          <TextField
            label="Exercise Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            fullWidth
            required
            margin="normal"
          />

          <TextField
            label="Description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            fullWidth
            required
            multiline
            rows={3}
            margin="normal"
          />

          <TextField
            label="Category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            select
            fullWidth
            required
            margin="normal"
          >
            {categories.map((option) => (
              <MenuItem key={option} value={option}>
                {option}
              </MenuItem>
            ))}
          </TextField>

          <Box mt={3} display="flex" justifyContent="space-between">
            <Button
              variant="contained"
              color="primary"
              type="submit"
              disabled={loading}
            >
              {loading ? "Adding..." : "Add Exercise"}
            </Button>

            <Button variant="outlined" color="secondary" onClick={() => navigate("/exercise")}>
              Cancel
            </Button>
          </Box>
        </form>
      </Paper>
    </Container>
  );
};

export default AddExercise;
