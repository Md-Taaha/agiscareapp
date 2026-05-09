import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";
import PinPrompt from "../components/PinPrompt.jsx";

const Settings = () => {
  const navigate = useNavigate();
  const { parent, resetApp, pin } = useApp();
  const [pinMode, setPinMode] = useState(null);

  const handleCancelPin = () => setPinMode(null);

  const handleSuccessPin = () => {
    if (pinMode === "EDIT") {
      setPinMode(null);
      navigate("/settings/edit-info");
    } else if (pinMode === "SIGNOUT") {
      setPinMode(null);
      // "Sign Out" just goes home. DO NOT resetApp() as that wipes local storage data.
      navigate("/", { replace: true });
    }
  };

  return (
    <div className="page">
      <div className="content">
        <div className="card">
          <h2>Settings</h2>
          <div className="section-subtitle">Profile</div>
          <div className="list-item">
            <div>
              <strong>{parent.name || "Parent"}</strong> — Age{" "}
              {parent.age || "N/A"}
            </div>
            <div className="muted">
              Conditions:{" "}
              {parent.conditions?.length
                ? parent.conditions.join(", ")
                : "None"}
            </div>
          </div>

          <div className="section-subtitle">Customise</div>
          <p className="muted">
            Font size, color theme, notification tone, and language are shown as
            placeholders in this prototype.
          </p>
          <div className="list-item">
            <strong>Font size:</strong> Normal
          </div>
          <div className="list-item">
            <strong>Color theme:</strong> High visibility
          </div>
          <div className="list-item">
            <strong>Notification tone:</strong> Default
          </div>
          <div className="list-item">
            <strong>Language:</strong> English
          </div>

          <div className="section-subtitle">Adult Child Controls</div>
          <button
            className="secondary-button"
            disabled={!pin}
            onClick={() => setPinMode("EDIT")}
          >
            Edit Info (PIN required)
          </button>

          <button
            className="secondary-button danger"
            disabled={!pin}
            onClick={() => setPinMode("SIGNOUT")}
          >
            Sign Out (PIN required)
          </button>
        </div>
      </div>

      <PinPrompt
        mode={pinMode}
        onCancel={handleCancelPin}
        onSuccess={handleSuccessPin}
      />
    </div>
  );
};

export default Settings;
