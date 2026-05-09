// src/screens/RoleSelection.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";

const RoleSelection = () => {
  const navigate = useNavigate();
  const { isParentSetup } = useApp();

  const handleParent = () => {
    if (!isParentSetup) {
      window.alert("Please ask your adult child to set up your profile.");
      return;
    }
    navigate("/parent/dashboard");
  };

  return (
    <div className="centered-container">
      <div className="card">
        <h1 className="title">Who is using the app?</h1>
        <div className="button-group-vertical">
          <button
            className="primary-button"
            onClick={() => navigate("/ac/login")}
          >
            I am the adult child
          </button>
          <button className="secondary-button" onClick={handleParent}>
            I am the parent
          </button>
        </div>
      </div>
    </div>
  );
};

export default RoleSelection;
