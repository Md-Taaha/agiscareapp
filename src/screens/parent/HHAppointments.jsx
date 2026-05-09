import React, { useState } from "react";
import { useApp } from "../../context/AppContext.jsx";

const HHAppointments = () => {
  const { appointments, setAppointments } = useApp();
  const [form, setForm] = useState({
    doctor: "",
    reason: "",
    date: "",
    mode: "offline",
  });

  const handleChange = (field, value) => {
    setForm((f) => ({ ...f, [field]: value }));
  };

  const handleAdd = () => {
    if (!form.date || !form.doctor) {
      window.alert("Please fill at least doctor and date.");
      return;
    }
    setAppointments((prev) => [
      ...prev,
      {
        id: Date.now(),
        date: form.date,
        doctor: form.doctor,
        reason: form.reason,
        mode: form.mode,
        status: "Upcoming",
      },
    ]);
    setForm({ doctor: "", reason: "", date: "", mode: "offline" });
  };

  const upcoming = appointments.filter((a) => a.status === "Upcoming");
  const past = appointments.filter((a) => a.status === "Past");

  return (
    <div className="page">
      <div className="content">
        <div className="card">
          <h2>Doctor Appointments</h2>
          <div className="section-subtitle">Upcoming</div>
          {upcoming.length === 0 && (
            <p className="muted">No upcoming appointments.</p>
          )}
          {upcoming.map((a) => (
            <div key={a.id} className="list-item">
              <strong>{a.date}</strong> — {a.doctor}
              <div className="muted">
                {a.reason} ({a.mode})
              </div>
            </div>
          ))}

          <div className="section-subtitle">Past</div>
          {past.length === 0 && <p className="muted">No past appointments.</p>}
          {past.map((a) => (
            <div key={a.id} className="list-item">
              <strong>{a.date}</strong> — {a.doctor}
              <div className="muted">
                {a.reason} ({a.mode})
              </div>
            </div>
          ))}

          <h3 style={{ marginTop: "1rem" }}>Book Appointment</h3>
          <div className="field-row">
            <label className="field">
              <span>Doctor</span>
              <input
                value={form.doctor}
                onChange={(e) => handleChange("doctor", e.target.value)}
              />
            </label>
            <label className="field">
              <span>Date</span>
              <input
                type="date"
                value={form.date}
                onChange={(e) => handleChange("date", e.target.value)}
              />
            </label>
          </div>
          <label className="field">
            <span>Reason</span>
            <input
              value={form.reason}
              onChange={(e) => handleChange("reason", e.target.value)}
              placeholder='e.g. "BP follow-up"'
            />
          </label>
          <label className="field">
            <span>Mode</span>
            <select
              value={form.mode}
              onChange={(e) => handleChange("mode", e.target.value)}
            >
              <option value="offline">Offline</option>
              <option value="online">Online</option>
            </select>
          </label>
          <button className="primary-button" onClick={handleAdd}>
            Confirm Appointment
          </button>
        </div>
      </div>
    </div>
  );
};

export default HHAppointments;
