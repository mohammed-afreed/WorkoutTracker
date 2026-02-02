import React from "react";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";

const NavBar = () => {
  const navigate = useNavigate();
  const isLoggedIn = !!localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <AppBar
      position="fixed"
      sx={{
        backgroundColor: "#1976d2",
        boxShadow: "0px 2px 10px rgba(0,0,0,0.2)",
        width: "100%",
        left: 0,
        top: 0,
        zIndex: 1100,
      }}
    >
      <Toolbar>
        {/* Logo / Title */}
        <Typography
          variant="h6"
          sx={{ flexGrow: 1, cursor: "pointer", fontWeight: "bold" }}
          onClick={() => navigate("/")}
        >
          Workout Tracker 💪
        </Typography>

        {/* Navbar Buttons */}
        <Box>
          {!isLoggedIn ? (
            <>
              <Button color="inherit" onClick={() => navigate("/signup")}>
                Signup
              </Button>
              <Button color="inherit" onClick={() => navigate("/login")}>
                Login
              </Button>
            </>
          ) : (
            <>
              <Button color="inherit" onClick={() => navigate("/exercise")}>
                Exercises
              </Button>
              <Button color="inherit" onClick={() => navigate("/add-exercise")}>
                Add Exercise
              </Button>

              {/* New buttons for workouts */}
              <Button color="inherit" onClick={() => navigate("/workouts")}>
                Workouts
              </Button>
              <Button color="inherit" onClick={() => navigate("/add-workouts")}>
                Add Workout
              </Button>
              <Button color="inherit" onClick={() => navigate("/report")}>
                Report
              </Button>

              <Button color="inherit" onClick={handleLogout}>
                Logout
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default NavBar;
