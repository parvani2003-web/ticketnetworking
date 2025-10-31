import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../api/auth";
import { useAuth } from "../api/auth";
import AnimatedBackground from "../components/AnimatedBackground";
import { motion } from "framer-motion";
import "../styles/auth.css";

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const data = await loginUser(email, password);
      const userData = data.user || { email, role: "User" };
      login(userData, data.access_token);
      alert("Login successful!");
      navigate("/tickets");
    } catch (error) {
      console.error("Login Error:", error);
      alert("Invalid credentials. Please try again.");
    }
  };

  return (
    <div className="auth-container">
      <AnimatedBackground />
      <motion.form
        onSubmit={handleLogin}
        className="auth-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4 }}
      >
        <h2 className="auth-title">Welcome Back</h2>
        <input
          type="email"
          placeholder="Email"
          className="auth-input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          className="auth-input"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" className="auth-button">
          Login
        </button>
        <a className="auth-link" onClick={() => navigate("/signup")}>
          Don’t have an account? Sign up
        </a>
      </motion.form>
    </div>
  );
};

export default LoginPage;