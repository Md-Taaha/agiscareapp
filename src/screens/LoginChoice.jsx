// src/screens/LoginChoice.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

const LoginChoice = () => {
  const navigate = useNavigate();

  return (
    <div className="welcome-page">
      <div className="welcome-phone">
        {/* TOP BLUE SECTION */}
        <div className="welcome-hero">
          <button
            className="welcome-back-btn"
            onClick={() => navigate(-1)}
          >
            ← Back
          </button>

          <div className="welcome-hero-text">
            <h1>Welcome Back</h1>
            <p>Select how you want to log in.</p>
          </div>
        </div>

        {/* WHITE BOTTOM SECTION */}
        <div className="welcome-bottom">
          {/* Adult login → Adult Child Login page */}
          <button
            className="welcome-btn primary"
            onClick={() => navigate("/ac/login")}
          >
            Adult Login
          </button>

          {/* ✅ Parent login → Parent Login page (NOT dashboard) */}
          <button
            className="welcome-btn secondary"
            onClick={() => navigate("/parent/login")}
          >
            Parent Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginChoice;
