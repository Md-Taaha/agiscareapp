import React from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";

const SettingsEditInfo = () => {
  const navigate = useNavigate();
  const {
    parent,
    setParent,
    medications,
    setMedications,
    manualDoctors,
    setManualDoctors,
    setInsurance,
    setPreferences,
  } = useApp();

  const handleChangeParent = (field, value) => {
    setParent((prev) => ({ ...prev, [field]: value }));
  };

  const handleResetMeds = () => {
    setMedications([]);
  };

  const handleResetDoctors = () => {
    setManualDoctors([]);
  };

  const handleClearInsurance = () => {
    setInsurance({ policyNumber: "", expiry: "", documentName: "" });
  };

  const handleDefaultPrefs = () => {
    setPreferences({
      routineReminder: "2m",
      refillAlert: true,
      inactivityHours: 24,
      sosRecipients: { primary: "Adult Child", secondary: "" },
    });
  };

  return (
    <div className="page">
      <div className="content">
        <div className="card">
          <h2>Edit Parent Info (Adult Child)</h2>
          <p className="muted">
            Make quick edits to parent details and reset lists. For full
            configuration you can re-run parts of the setup later.
          </p>

          <h3>Basic details</h3>
          <label className="field">
            <span>Name</span>
            <input
              value={parent.name}
              onChange={(e) => handleChangeParent("name", e.target.value)}
            />
          </label>
          <label className="field">
            <span>Phone</span>
            <input
              value={parent.phone}
              onChange={(e) => handleChangeParent("phone", e.target.value)}
            />
          </label>

          <h3>Quick tools</h3>
          <div className="button-group-vertical">
            <button className="secondary-button" onClick={handleResetMeds}>
              Clear medicines list
            </button>
            <button className="secondary-button" onClick={handleResetDoctors}>
              Clear manual doctors
            </button>
            <button className="secondary-button" onClick={handleClearInsurance}>
              Clear insurance details
            </button>
            <button className="secondary-button" onClick={handleDefaultPrefs}>
              Reset preferences to default
            </button>
          </div>

          <button
            className="primary-button"
            style={{ marginTop: "1rem" }}
            onClick={() => navigate("/settings")}
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsEditInfo;
