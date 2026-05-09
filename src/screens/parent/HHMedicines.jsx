import React from "react";
import { useApp } from "../../context/AppContext.jsx";

const HHMedicines = () => {
  const { medications } = useApp();

  return (
    <div className="page">
      <div className="content">
        <div className="card">
          <h2>Medicine List</h2>
          <p className="muted">
            Read-only for parent. Adult child can edit from Settings → Edit
            Info.
          </p>
          <div className="list">
            {medications.map((m) => (
              <div key={m.id} className="list-item">
                <div>
                  <strong>{m.name}</strong> — {m.dose}
                </div>
                <div className="muted">Schedule: {m.schedule}</div>
                <div className="muted">Tablets left: {m.tabletsLeft}</div>
                {m.tabletsLeft < 6 && (
                  <div className="warning">
                    Refill soon (less than 6 tablets left)
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HHMedicines;
