import { useState } from "react";

function AddWorkout() {
  const [exercise, setExercise] = useState("");
  const [sets, setSets] = useState("");
  const [reps, setReps] = useState("");
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");

  const handleAdd = () => {
    if (!exercise || !sets || !reps || !date) {
      setMessage("⚠️ Please fill all fields");
      return;
    }

    const newWorkout = { exercise, sets, reps, date };

    // get old data
    const old = JSON.parse(localStorage.getItem("workouts")) || [];

    // add new
    old.push(newWorkout);

    // save
    localStorage.setItem("workouts", JSON.stringify(old));

    // success message
    setMessage("🔥 Workout Added! Keep going 💪");

    // clear inputs
    setExercise("");
    setSets("");
    setReps("");
    setDate("");
  };

  return (
    <div className="form-container">
      <div className="form-box">
        <h2>Add Workout</h2>

        <input value={exercise} placeholder="Exercise" onChange={(e)=>setExercise(e.target.value)} />
        <input value={sets} placeholder="Sets" onChange={(e)=>setSets(e.target.value)} />
        <input value={reps} placeholder="Reps" onChange={(e)=>setReps(e.target.value)} />
        <input value={date} type="date" onChange={(e)=>setDate(e.target.value)} />

        <button onClick={handleAdd}>Add Workout</button>

        <p>{message}</p>
      </div>
    </div>
  );
}

export default AddWorkout;