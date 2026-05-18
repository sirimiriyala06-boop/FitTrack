import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import Login from "./Login";
import Register from "./Register";
import AddWorkout from "./AddWorkout";
import ViewWorkouts from "./ViewWorkouts";
import "./App.css";

function App() {
  return (
    <Router>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/login">Login</Link>
        <Link to="/add">Add Workout</Link>
        <Link to="/view">View Workouts</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/add" element={<AddWorkout />} />
        <Route path="/view" element={<ViewWorkouts />} />
      </Routes>
    </Router>
  );
}

export default App;