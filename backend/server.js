const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/FitTrack")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));


// ✅ User Schema
const User = mongoose.model("User", {
  username: String,
  email: String,
  password: String
});


// ✅ Workout Schema
const Workout = mongoose.model("Workout", {
  exercise: String,
  sets: Number,
  reps: Number,
  username: String
});


// ================= USER ROUTES =================

// Register
app.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  const user = new User({ name, email, password });
  await user.save();

  res.send("User Registered successfully!s");
});

// Login
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email, password });

  if (user) {
    res.json(user);
  } else {
    res.status(401).send("Invalid credentials");
  }
});


// ================= WORKOUT ROUTES =================

// Add workout
app.post("/workouts/add", async (req, res) => {
  console.log("Request received:", req.body);
  const workout = new Workout(req.body);
  await workout.save();
  res.send("Workout Added");
});

// Get workouts
app.get("/workouts", async (req, res) => {
  const data = await Workout.find();
  res.json(data);
});

// Delete workout
app.delete("/workouts/:id", async (req, res) => {
  await Workout.findByIdAndDelete(req.params.id);
  res.send("Deleted");
});


// ✅ Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});