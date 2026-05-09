// src/components/Layout/TopBar.jsx
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const TopBar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // All screens where TopBar should NOT appear
  const hiddenRoutes = ["/", "/login", "/signup", "/ac/login", "/ac/signup", "/parent/create-account"];



  if (hiddenRoutes.includes(location.pathname)) {
    return null;
  }

  return (
    <div className="top-bar">
      <div className="top-bar-left">
        <button onClick={() => navigate(-1)} className="link-button">
          ◀ Back
        </button>
        <button onClick={() => navigate("/")} className="link-button">
          Home
        </button>
      </div>

      <div className="top-bar-right">
        <button
          onClick={() => navigate("/settings")}
          className="link-button"
        >
          Settings
        </button>
      </div>
    </div>
  );
};

export default TopBar;
