import React from "react";
import { useNavigate } from "react-router-dom";

const HealthHubHome = () => {
  const navigate = useNavigate();

  return (
    <div className="page">
      <div className="content">
        <div className="card">
          <h2>HealthHub</h2>
          <p className="muted">
            All your health information in one place. Read-only for parent,
            editable from adult child (via PIN).
          </p>
          <div className="button-group-vertical">
            <button
              className="secondary-button"
              onClick={() => navigate("/parent/healthhub/medicines")}
            >
              Medicine List
            </button>
            <button
              className="secondary-button"
              onClick={() => navigate("/parent/healthhub/appointments")}
            >
              Doctor Appointments
            </button>
            <button
              className="secondary-button"
              onClick={() => navigate("/parent/healthhub/history")}
            >
              Medical History
            </button>
            <button
              className="secondary-button"
              onClick={() => navigate("/parent/healthhub/insurance")}
            >
              Insurance
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HealthHubHome;
