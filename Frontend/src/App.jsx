import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar from "./components/NavBar";
import Signup from "./components/Signup";
import Home from "./components/Home";
import Login from "./components/Login";
import Protected from "./components/Protected"; 
import ProtectedRoute from "./components/ProtectedRoute"; 
import Exercise from "./components/Exercise";
import AddExercise from "./components/AddExercise";
import WorkoutForm from "./components/WorkoutForm";
import WorkoutList from "./components/WorkoutList";
import WorkoutReport from "./components/WorkoutReport";


function App() {
  return (
    <>
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          {/* <Route path="/exercise" element={<Exercise/>}/> */}

          <Route
            path="/protected"
            element={
              <ProtectedRoute>
                <Protected />
              </ProtectedRoute>
            }
          />
          <Route
            path="/exercise"
            element={
              <ProtectedRoute>
                <Exercise />
              </ProtectedRoute>
            }
          />
          <Route
            path="/add-exercise"
            element={
              <ProtectedRoute>
                <AddExercise/>
              </ProtectedRoute>
            }
          />
          <Route
            path="/add-workouts"
            element={
              <ProtectedRoute>
                <WorkoutForm/>
              </ProtectedRoute>
            }
          />
          <Route
            path="/workouts"
            element={
              <ProtectedRoute>
                <WorkoutList/>
              </ProtectedRoute>
            }
          />
          <Route
            path="/report"
            element={
              <ProtectedRoute>
                <WorkoutReport/>
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
