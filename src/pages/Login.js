import React, { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";
import "./Auth.css";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [isAdmin, setIsAdmin] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      let res;
      if (isAdmin) {
        res = await API.post("/admin/login", { username: form.email, password: form.password });
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("role", "admin");
      } else {
        res = await API.post("/users/login", form);
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("role", "user");
        localStorage.setItem("user", JSON.stringify(res.data.user));
      }
      navigate("/");
    } catch (error) {
      alert("Login Failed ❌");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>{isAdmin ? "Admin Login" : "Welcome Back"}</h2>
        <p className="auth-subtitle">
          {isAdmin ? "Login to the admin panel" : "Login to book your appointments"}
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <input
            name="email"
            placeholder={isAdmin ? "Username" : "Email address"}
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />
          <button type="submit" className="auth-submit">
            {isAdmin ? "Login as Admin" : "Login"}
          </button>
          <button type="button" className="auth-toggle" onClick={() => setIsAdmin(!isAdmin)}>
            Switch to {isAdmin ? "User" : "Admin"} Login
          </button>
        </form>

        {!isAdmin && (
          <p className="auth-footer">
            Don't have an account? <Link to="/register">Register here</Link>
          </p>
        )}
      </div>
    </div>
  );
}

export default Login;
