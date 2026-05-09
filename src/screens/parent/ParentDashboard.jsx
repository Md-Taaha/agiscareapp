// src/screens/parent/ParentDashboard.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext.jsx";

const ParentDashboard = () => {
  const navigate = useNavigate();
  const { parent, medications, setMedications } = useApp();

  // Filter medicines from context
  const medsDueNow = medications.filter((m) => m.dueNow);
  const medsMissed = medications.filter((m) => m.missed);

  const handleTaken = (medId) => {
    setMedications((prevMeds) =>
      prevMeds.map((m) =>
        m.id === medId
          ? {
              ...m,
              dueNow: false,
              missed: false,
              tabletsLeft: m.tabletsLeft > 0 ? m.tabletsLeft - 1 : 0,
            }
          : m
      )
    );
    // Optionally show a toast or alert
    // alert(`Marked medicine as taken.`);
  };

  const handleSkip = (medId) => {
    setMedications((prevMeds) =>
      prevMeds.map((m) =>
        m.id === medId
          ? {
              ...m,
              dueNow: false,
              missed: true, // Should we mark it as missed if skipped? Or just remove from due?
            }
          : m
      )
    );
    // alert(`Skipped medicine.`);
  };

  const handleTakenMissed = (medId) => {
    setMedications((prevMeds) =>
      prevMeds.map((m) =>
        m.id === medId
          ? {
              ...m,
              missed: false,
              tabletsLeft: m.tabletsLeft > 0 ? m.tabletsLeft - 1 : 0,
            }
          : m
      )
    );
  };

  return (
    <div className="auth-page">
      <div className="auth-phone">
        {/* HEADER CARD: greeting + avatar */}
        <div className="card" style={{ marginBottom: "0.75rem" }}>
          <div className="parent-header">
            <div className="avatar-placeholder-large">
              {parent.photo ? (
                <img
                  src={parent.photo}
                  alt="avatar"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    borderRadius: "50%",
                  }}
                />
              ) : (
                <span>
                  {(parent.name || "P").charAt(0).toUpperCase()}
                </span>
              )}
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: "1.1rem" }}>
                Good Afternoon,
                <br />
                {parent.name || "Parent"}
              </div>
              <div style={{ fontSize: "0.9rem", marginTop: "0.25rem" }}>
                {parent.age ? `Age ${parent.age}` : "Age --"} •{" "}
                {parent.conditions && parent.conditions.length > 0
                  ? parent.conditions.join(", ")
                  : "No conditions listed"}
              </div>
            </div>
          </div>
        </div>

        {/* MEDICINES CARD */}
        <div className="card" style={{ marginBottom: "0.75rem" }}>
          <h3>Medicines</h3>

          {medsDueNow.length > 0 ? (
            <>
              <p
                style={{
                  fontSize: "0.9rem",
                  marginTop: "0.6rem",
                  marginBottom: "0.35rem",
                }}
              >
                Due now
              </p>

              {medsDueNow.map((med) => (
                <div key={med.id} className="med-item">
                  <div>
                    <div style={{ fontWeight: 700 }}>
                      {med.name} — {med.dose}
                    </div>
                    <div style={{ fontSize: "0.85rem" }}>
                      Schedule: {med.schedule}
                    </div>
                  </div>

                  <div className="med-actions">
                    <button
                      className="primary-button small"
                      onClick={() => handleTaken(med.id)}
                    >
                      Taken
                    </button>
                    <button
                      className="secondary-button small"
                      onClick={() => handleSkip(med.id)}
                    >
                      Skip
                    </button>
                  </div>
                </div>
              ))}
            </>
          ) : (
            <p className="muted" style={{ marginTop: "0.5rem" }}>
              No medicines due right now.
            </p>
          )}

          <hr style={{ margin: "0.75rem 0" }} />

          {medsMissed.length > 0 ? (
            <>
              <p
                style={{
                  fontSize: "0.9rem",
                  marginTop: "0.2rem",
                  marginBottom: "0.35rem",
                }}
              >
                Missed medicines
              </p>

              {medsMissed.map((med) => (
                <div key={med.id} className="med-item">
                  <div>
                    <div style={{ fontWeight: 700 }}>
                      {med.name} — {med.dose}
                    </div>
                    <div style={{ fontSize: "0.85rem" }}>
                      Schedule: {med.schedule}
                    </div>
                  </div>

                  <button
                    className="primary-button small"
                    onClick={() => handleTakenMissed(med.id)}
                  >
                    Taken now
                  </button>
                </div>
              ))}
            </>
          ) : (
            <p className="muted">No missed medicines.</p>
          )}
        </div>

        {/* MAIN ACTION BUTTONS – SOS / HealthHub / Daily Tasks */}
        <div className="card">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: "0.75rem",
            }}
          >
            <button
              className="primary-button"
              style={{
                flex: 1,
                borderRadius: "999px",
                backgroundColor: "#ef4444", // Red for SOS
                border: "none",
              }}
              onClick={() => navigate("/parent/sos")}
            >
              SOS
            </button>

            <button
              className="secondary-button"
              style={{
                flex: 1,
                borderRadius: "999px",
              }}
              onClick={() => navigate("/parent/healthhub")}
            >
              HealthHub
            </button>

            <button
              className="secondary-button"
              style={{
                flex: 1,
                borderRadius: "999px",
              }}
              onClick={() => navigate("/parent/daily-tasks")}
            >
              Daily Tasks
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ParentDashboard;
