import "./Login.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const user={email:"gagana@gmail.com",password:"1234"}
  const handleLogin = () => {
    console.log("Login clicked", email, password);

    // const user = JSON.parse(localStorage.getItem("user"));
    console.log("Stored user:", user);

    if (!user) {
      alert("No user found! Register first.");
      return;
    }

    if (email === user.email && password === user.password) {
      alert("Login Success ✅");
      navigate("/home");
    } else {
      alert("Invalid Credentials ❌");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Login</h2>

        <input
          type="text"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}

export default Login;