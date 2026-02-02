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
import api from "../api/axios";

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    userName: "",
    password: "",
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async(e) => {
  e.preventDefault();
  try {
    const res = await api.post("/login",formData);
    if(res.status === 200) {
      localStorage.setItem("token", res.data.token);
      navigate("/protected");
    } else {
      alert("Login failed");
    }
  } catch(err) {
    console.log(err);
    alert("Login failed");
  }
};


  return (
    <Container
      maxWidth="xs"
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
      }}
    >
      <Paper
        elevation={6}
        sx={{
          p: 4,
          width: "100%",
          borderRadius: 3,
          textAlign: "center",
        }}
      >
        <Typography variant="h5" gutterBottom fontWeight="bold">
          Login
        </Typography>

        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            fullWidth
            margin="normal"
            id="userName"
            label="Username"
            variant="outlined"
            value={formData.userName}
            onChange={handleChange}
            required
          />

          <TextField
            fullWidth
            margin="normal"
            id="password"
            label="Password"
            type="password"
            variant="outlined"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{ mt: 2, py: 1, borderRadius: 2 }}
          >
            Login
          </Button>

          <Typography variant="body2" sx={{ mt: 2 }}>
            Don’t have an account?{" "}
            <Button onClick={() => navigate("/signup")}>Sign Up</Button>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
};

export default Login;
