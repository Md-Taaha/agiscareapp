import React, { useState } from "react";
import { useApp } from "../context/AppContext.jsx";

const PinPrompt = ({ mode, onSuccess, onCancel }) => {
  const { pin } = useApp();
  const [enteredPin, setEnteredPin] = useState("");
  const [error, setError] = useState("");

  const handleConfirm = () => {
    if (enteredPin === pin) {
      setError("");
      onSuccess();
    } else {
      setError("Incorrect PIN. Please try again.");
    }
  };

  if (!mode) return null;

  return (
    <div className="pin-overlay">
      <div className="card pin-card">
        <h3>Enter PIN</h3>
        <p className="muted">
          PIN is required for {mode === "EDIT" ? "editing info" : "signing out"}.
        </p>
        <label className="field">
          <span>PIN</span>
          <input
            type="password"
            value={enteredPin}
            onChange={(e) => setEnteredPin(e.target.value)}
          />
        </label>
        {error && <div className="error">{error}</div>}
        <div className="button-group">
          <button className="secondary-button" onClick={onCancel}>
            Cancel
          </button>
          <button className="primary-button" onClick={handleConfirm}>
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default PinPrompt;
