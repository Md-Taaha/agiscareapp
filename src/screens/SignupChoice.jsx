// src/screens/SignupChoice.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

const SignupChoice = () => {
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
            <h1>Welcome to Agriscare</h1>
            <p>Create your Agriscare account.</p>
          </div>
        </div>

        {/* WHITE BOTTOM SECTION – ONLY ADULT SIGN UP */}
        <div className="welcome-bottom">
          <button
            className="welcome-btn primary"
            onClick={() => navigate("/ac/signup")}
          >
            Adult Sign Up
          </button>
        </div>
      </div>
    </div>
  );
};

export default SignupChoice;

