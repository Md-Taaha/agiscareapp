import React, { useState } from "react";
import { useApp } from "../../context/AppContext.jsx";

const DailyTasks = () => {
  const { tasks, setTasks } = useApp();
  const [reminderText, setReminderText] = useState("");

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const progress =
    tasks.length === 0
      ? 0
      : (tasks.filter((t) => t.done).length / tasks.length) * 100;

  const handleAddReminder = () => {
    if (!reminderText.trim()) return;
    setTasks((prev) => [
      ...prev,
      {
        id: Date.now(),
        label: reminderText,
        done: false,
        auto: false,
      },
    ]);
    setReminderText("");
  };

  return (
    <div className="page">
      <div className="content">
        <div className="card">
          <h2>Daily Tasks & Reminders</h2>
          <div className="tasks-list">
            {tasks.map((t) => (
              <div key={t.id} className="task-item">
                <div>
                  <strong>{t.label}</strong>
                  <div className="muted">
                    {t.auto ? "Auto-tracked (simulated)" : "Manual"}
                  </div>
                </div>
                <button
                  className={
                    t.done
                      ? "primary-button small"
                      : "secondary-button small"
                  }
                  onClick={() => toggleTask(t.id)}
                >
                  {t.done ? "Done" : "Mark Done"}
                </button>
              </div>
            ))}
          </div>
          <div className="progress-wrapper">
            <div>Daily progress</div>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>

        <div className="card">
          <h3>Add Reminder (Voice-style)</h3>
          <p className="muted">Example: “Remind me to drink water at 3 PM.”</p>
          <label className="field">
            <span>What should we remind you?</span>
            <input
              type="text"
              value={reminderText}
              onChange={(e) => setReminderText(e.target.value)}
              placeholder="Type your reminder sentence"
            />
          </label>
          <button className="primary-button" onClick={handleAddReminder}>
            Create Reminder
          </button>
        </div>
      </div>
    </div>
  );
};

export default DailyTasks;
