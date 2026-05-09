// src/screens/Welcome.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <div className="welcome-page">
      <div className="welcome-phone">
        {/* TOP BLUE HERO SECTION */}
        <div className="welcome-hero">
          <div className="welcome-brand">Agriscare</div>

          <div className="welcome-hero-text">
            <h1>Welcome to Agriscare</h1>
            <p>Gentle support for elders, peace of mind for you.</p>
          </div>
        </div>

        {/* WHITE BOTTOM SHEET WITH ACTIONS */}
        <div className="welcome-bottom">
          <p className="welcome-tagline">
            Keep medicines, doctors and daily care in one simple place.
          </p>

          <button
            className="welcome-btn primary"
            onClick={() => navigate("/login")}
          >
            Log in
          </button>

          <button
            className="welcome-btn secondary"
            onClick={() => navigate("/signup")}
          >
            Sign up
          </button>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
