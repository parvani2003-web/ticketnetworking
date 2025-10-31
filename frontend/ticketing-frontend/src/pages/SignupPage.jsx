

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AnimatedBackground from "../components/AnimatedBackground";
import api from "../api/axiosInstance";
import { motion } from "framer-motion";
import "../styles/auth.css";

const SignupPage = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [contact, setContact] = useState("");
  const [location, setLocation] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("customer");

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name,
        email,
        contact_number: contact,
        location,
        password,
        role,
      };
      const res = await api.post("/auth/signup", payload);
      if (res.status === 200) {
        alert("Signup successful! Please log in.");
        navigate("/login");
      }
    } catch (error) {
      console.error("Signup Error:", error);
      alert(error.response?.data?.detail || "Signup failed");
    }
  };

  return (
    <div className="auth-container">
      <AnimatedBackground />
      <motion.form
        className="auth-card"
        onSubmit={handleSignup}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4 }}
      >
        <h2 className="auth-title">Create an Account</h2>

        <input
          type="text"
          placeholder="Full Name"
          className="auth-input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          className="auth-input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Contact Number"
          className="auth-input"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
        />
        <input
          type="text"
          placeholder="Location"
          className="auth-input"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        <select
          className="auth-input"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          required
        >
          <option value="customer">Customer</option>
          <option value="agent">Agent</option>
          <option value="engineer">Engineer</option>
          <option value="manager">Manager</option>
        </select>
        <input
          type="password"
          placeholder="Password"
          className="auth-input"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" className="auth-button">
          Sign Up
        </button>
        <a className="auth-link" onClick={() => navigate("/login")}>
          Already have an account? Login
        </a>
      </motion.form>
    </div>
  );
};

export default SignupPage;