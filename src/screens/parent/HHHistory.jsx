import React from "react";
import { useApp } from "../../context/AppContext.jsx";

const HHHistory = () => {
  const { history } = useApp();

  return (
    <div className="page">
      <div className="content">
        <div className="card">
          <h2>Medical History</h2>
          <p className="muted">
            Doctor-controlled, read-only. Data would be synced from hospital in
            a real implementation.
          </p>
          {history.map((h) => (
            <div key={h.id} className="list-item">
              <strong>
                {h.date} — {h.doctor}
              </strong>
              <div>{h.summary}</div>
              <div className="muted">
                Diagnoses: {h.diagnoses} • Prescriptions: {h.prescriptions}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HHHistory;
