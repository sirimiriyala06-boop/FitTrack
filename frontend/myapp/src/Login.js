import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {
  const navigate = useNavigate();
  const [user, setUser] = useState("");

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Login</h2>

        <input placeholder="Username" onChange={(e)=>setUser(e.target.value)} />
        <input type="password" placeholder="Password" />

        <button onClick={()=>navigate("/add")}>Login</button>

        <p>
          Don't have an account?{" "}
          <span onClick={() => navigate("/register")}>Register</span>
        </p>
      </div>
    </div>
  );
}

export default Login;