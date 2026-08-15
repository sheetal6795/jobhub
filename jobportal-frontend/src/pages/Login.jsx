import { useState } from "react";
import axios from "axios";
import "./Login.css";

function Login() {
  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const login = () => {
    axios
      .post("https://jobhub-backend-xmda.onrender.com/api/auth/login", user)
      .then((res) => {
        localStorage.setItem("token", res.data);
        alert("Login Successful!");
      })
      .catch(() => {
        alert("Invalid email or password");
      });
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Welcome Back 👋</h1>
        <p>Login to continue your journey.</p>

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          onChange={handleChange}
        />

        <button onClick={login}>Login</button>

        <p className="register-link">
          Don't have an account? <span>Register</span>
        </p>
      </div>
    </div>
  );
}

export default Login;