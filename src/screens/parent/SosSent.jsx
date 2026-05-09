import React from "react";
import { useNavigate } from "react-router-dom";

const SosSent = () => {
  const navigate = useNavigate();

  return (
    <div className="page sos-page">
      <div className="content-center">
        <div className="card sos-card">
          <h2>SOS Sent</h2>
          <p>
            SOS sent to your adult child and nearest hospital. A call has been
            placed for emergency help.
          </p>
          <div className="button-group">
            <button
              className="primary-button"
              onClick={() => navigate("/parent/dashboard")}
            >
              Back to Home
            </button>
            <button
              className="secondary-button"
              onClick={() =>
                window.alert("Calling adult child… (demo only).")
              }
            >
              Call adult child
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SosSent;
