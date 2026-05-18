import { useState } from "react";

function Auth() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="card">
      <h2>{isLogin ? "Login" : "Register"}</h2>

      {!isLogin && <input placeholder="Name" />}
      <input placeholder="Email" />
      <input placeholder="Password" type="password" />

      <button>{isLogin ? "Login" : "Register"}</button>

      <p
        style={{ cursor: "pointer", color: "blue" }}
        onClick={() => setIsLogin(!isLogin)}
      >
        {isLogin ? "New user? Register" : "Already have account? Login"}
      </p>
    </div>
  );
}

export default Auth;