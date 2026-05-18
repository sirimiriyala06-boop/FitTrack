import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="hero">
      <div className="hero-text">
        <h1>Welcome to FitTrack</h1>

        <p>
          Build strength. Stay consistent. Become unstoppable.
        </p>

        <div className="hero-buttons">
          <button onClick={() => navigate("/add")}>Start Workout</button>
          <button className="secondary" onClick={() => navigate("/view")}>
            View Workouts
          </button>
        </div>
      </div>
    </div>
  );
}

export default Home;