import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  Paper,
} from "@mui/material";
import { Person, Email, Lock } from "@mui/icons-material";
import api from "../api/axios";

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    userName: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try{
      const res=await api.post("/signup",formData);
      console.log("signup sucessful",formData);
      alert("submitted sucessfully");
      navigate("/login");
    }
    catch(err)
    {
      console.log(err);
    }
  };

  return (
    <Container
      maxWidth="sm"
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
      }}
    >
      <Paper elevation={6} sx={{ p: 4, borderRadius: 3, width: "100%" }}>
        <Typography variant="h4" align="center" gutterBottom>
          Create Account
        </Typography>

        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ mt: 2, display: "flex", flexDirection: "column", gap: 3 }}
        >
          <TextField
            id="userName"
            label="Name"
            variant="outlined"
            value={formData.userName}
            onChange={handleChange}
            InputProps={{
              startAdornment: <Person sx={{ mr: 1 }} />,
            }}
            required
            fullWidth
          />

          <TextField
            id="email"
            label="Email"
            type="email"
            variant="outlined"
            value={formData.email}
            onChange={handleChange}
            InputProps={{
              startAdornment: <Email sx={{ mr: 1 }} />,
            }}
            required
            fullWidth
          />

          <TextField
            id="password"
            label="Password"
            type="password"
            variant="outlined"
            value={formData.password}
            onChange={handleChange}
            InputProps={{
              startAdornment: <Lock sx={{ mr: 1 }} />,
            }}
            required
            fullWidth
          />

          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            sx={{
              py: 1.2,
              fontSize: "1rem",
              fontWeight: "bold",
              mt: 1,
              borderRadius: 2,
            }}
          >
            Sign Up
          </Button>

          <Typography align="center" sx={{ mt: 2 }}>
            Already have an account?{" "}
            <Button onClick={() => navigate("/login")}>Login</Button>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};

export default Signup;
