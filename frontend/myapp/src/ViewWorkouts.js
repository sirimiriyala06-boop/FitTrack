import { useEffect, useState } from "react";

function ViewWorkouts() {
  const [workouts, setWorkouts] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("workouts")) || [];
    setWorkouts(data);
  }, []);

  return (
    <div className="view-container">
      <h2>All Workouts</h2>

      {workouts.length === 0 ? (
        <p>No workouts yet 😢</p>
      ) : (
        workouts.map((w, i) => (
          <div className="card" key={i}>
            <h3>{w.exercise}</h3>
            <p>Sets: {w.sets}</p>
            <p>Reps: {w.reps}</p>
            <p>Date: {w.date}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default ViewWorkouts;