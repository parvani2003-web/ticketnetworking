// src/components/AuthForm.jsx
import React from "react";
import "../styles/auth.css";

const AuthForm = ({ title, fields, buttonText, onSubmit, linkText, linkTo, navigate }) => {
  return (
    <div className="auth-container">
      <form className="auth-card" onSubmit={onSubmit}>
        <h2 className="auth-title">{title}</h2>

        {fields.map(({ type, placeholder, value, onChange }, idx) => (
          <input
            key={idx}
            type={type}
            placeholder={placeholder}
            className="auth-input"
            value={value}
            onChange={onChange}
            required
          />
        ))}

        <button type="submit" className="auth-button">
          {buttonText}
        </button>

        <a className="auth-link" onClick={() => navigate(linkTo)}>
          {linkText}
        </a>
      </form>
    </div>
  );
};

export default AuthForm;
