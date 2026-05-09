import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext.jsx";

// Sample default medicines used in step 3 (you can change these)
const defaultMeds = [
  {
    id: 1,
    name: "Metformin",
    dose: "500mg",
    schedule: "Morning & Night",
    tabletsLeft: 20,
    dueNow: true,
    missed: false,
  },
  {
    id: 2,
    name: "Atorvastatin",
    dose: "20mg",
    schedule: "Night",
    tabletsLeft: 30,
    dueNow: false,
    missed: false,
  },
];

const AcSetup = () => {
  const navigate = useNavigate();
  const {
    parent,
    setParent,
    medicalConditionsList,
    linkedDoctors,
    setLinkedDoctors,
    manualDoctors,
    setManualDoctors,
    medications,
    setMedications,
    insurance,
    setInsurance,
    preferences,
    setPreferences,
    pin,
    setPin,
    setIsParentSetup,
  } = useApp();

  const [step, setStep] = useState(1);

  const next = () => {
    if (step < 7) {
      setStep((s) => s + 1);
    } else {
      if (!pin) {
        window.alert("Please set a PIN before finishing.");
        return;
      }
      setIsParentSetup(true);
      navigate("/parent/dashboard", { replace: true });
    }
  };

  const back = () => {
    if (step > 1) {
      setStep((s) => s - 1);
    } else {
      navigate(-1); // back to Create Parent Account screen
    }
  };

  const toggleCondition = (condition) => {
    setParent((prev) => {
      const exists = prev.conditions.includes(condition);
      return {
        ...prev,
        conditions: exists
          ? prev.conditions.filter((c) => c !== condition)
          : [...prev.conditions, condition],
      };
    });
  };

  const handleAddDoctor = () => {
    const id = Date.now();
    setManualDoctors((prev) => [
      ...prev,
      {
        id,
        name: "",
        specialty: "",
        phone: "",
        hospital: "",
        isNew: true,
      },
    ]);
  };

  const updateManualDoctor = (id, field, value) => {
    setManualDoctors((prev) =>
      prev.map((d) => (d.id === id ? { ...d, [field]: value } : d))
    );
  };

  const removeManualDoctor = (id) => {
    setManualDoctors((prev) => prev.filter((d) => d.id !== id));
  };

  const handleAddMedicine = () => {
    const id = Date.now();
    setMedications((prev) => [
      ...prev,
      {
        id,
        name: "",
        dose: "",
        schedule: "",
        tabletsLeft: 0,
        dueNow: false,
        missed: false,
        isNew: true,
      },
    ]);
  };

  const updateMedication = (id, field, value) => {
    setMedications((prev) =>
      prev.map((m) => (m.id === id ? { ...m, [field]: value } : m))
    );
  };

  const removeMedication = (id) => {
    setMedications((prev) => prev.filter((m) => m.id !== id));
  };

  // step content
  let content = null;

  if (step === 1) {
    content = (
      <div className="card">
        <h3>AC-2 — Add Parent</h3>

        <label className="field">
          <span>Parent Name</span>
          <input
            type="text"
            value={parent.name}
            onChange={(e) =>
              setParent((p) => ({ ...p, name: e.target.value }))
            }
            placeholder="Parent name"
          />
        </label>

        <div className="field-row">
          <label className="field">
            <span>Age</span>
            <input
              type="number"
              value={parent.age}
              onChange={(e) =>
                setParent((p) => ({ ...p, age: e.target.value }))
              }
              placeholder="Age"
            />
          </label>

          <label className="field">
            <span>Gender</span>
            <select
              value={parent.gender}
              onChange={(e) =>
                setParent((p) => ({ ...p, gender: e.target.value }))
              }
            >
              <option value="">Select</option>
              <option>Female</option>
              <option>Male</option>
              <option>Other</option>
            </select>
          </label>
        </div>

        <label className="field">
          <span>Photo URL (optional)</span>
          <input
            type="text"
            value={parent.photo}
            onChange={(e) =>
              setParent((p) => ({ ...p, photo: e.target.value }))
            }
            placeholder="http://..."
          />
        </label>

        <label className="field">
          <span>Address</span>
          <textarea
            value={parent.address}
            onChange={(e) =>
              setParent((p) => ({ ...p, address: e.target.value }))
            }
            placeholder="Address"
          />
        </label>

        <div className="field">
          <span>Medical conditions</span>
          <div className="chip-row">
            {medicalConditionsList.map((cond) => (
              <button
                key={cond}
                type="button"
                className={
                  parent.conditions.includes(cond)
                    ? "chip chip-selected"
                    : "chip"
                }
                onClick={() => toggleCondition(cond)}
              >
                {cond}
              </button>
            ))}
          </div>
        </div>

        <label className="field">
          <span>Allergies</span>
          <input
            type="text"
            value={parent.allergies}
            onChange={(e) =>
              setParent((p) => ({ ...p, allergies: e.target.value }))
            }
            placeholder="e.g., Penicillin"
          />
        </label>

        <label className="field">
          <span>Parent’s phone (where app will be used)</span>
          <input
            type="text"
            value={parent.phone}
            onChange={(e) =>
              setParent((p) => ({ ...p, phone: e.target.value }))
            }
            placeholder="Parent's phone"
          />
        </label>
      </div>
    );
  }

  if (step === 2) {
    content = (
      <div className="card">
        <h3>AC-3 — Link Doctors / Hospital System</h3>
        <p className="muted">
          Demo: add doctors manually. Real app would integrate with hospital
          systems.
        </p>

        <button
          className="secondary-button"
          type="button"
          onClick={() =>
            setLinkedDoctors((prev) => [
              ...prev,
              {
                id: Date.now(),
                name: "Dr. Sharma",
                hospital: "City Hospital",
                patientId: "P12345",
              },
            ])
          }
        >
          Add Sample Linked Hospital Doctor
        </button>

        <h4>Manual doctors</h4>

        <button
          className="secondary-button"
          type="button"
          onClick={handleAddDoctor}
        >
          + Add Doctor
        </button>

        <div className="list">
          {manualDoctors.length === 0 && (
            <p className="muted">No manual doctors yet.</p>
          )}
          {manualDoctors.map((d) => (
            <div key={d.id} className="list-item">
              <label className="field">
                <span>Name</span>
                <input
                  value={d.name}
                  onChange={(e) =>
                    updateManualDoctor(d.id, "name", e.target.value)
                  }
                />
              </label>

              <label className="field">
                <span>Specialty</span>
                <input
                  value={d.specialty}
                  onChange={(e) =>
                    updateManualDoctor(d.id, "specialty", e.target.value)
                  }
                />
              </label>

              <label className="field">
                <span>Phone</span>
                <input
                  value={d.phone}
                  onChange={(e) =>
                    updateManualDoctor(d.id, "phone", e.target.value)
                  }
                />
              </label>

              <label className="field">
                <span>Hospital</span>
                <input
                  value={d.hospital}
                  onChange={(e) =>
                    updateManualDoctor(d.id, "hospital", e.target.value)
                  }
                />
              </label>

              <button
                className="secondary-button small"
                type="button"
                onClick={() => removeManualDoctor(d.id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (step === 3) {
    content = (
      <div className="card">
        <h3>AC-4 — Add Medications (Initial Setup)</h3>
        <p className="muted">
          Start with hospital data (simulated) and adjust or add manually.
        </p>

        <button
          className="secondary-button"
          type="button"
          onClick={() => setMedications(defaultMeds)}
        >
          Load Sample Hospital Prescriptions
        </button>

        <h4>Medicines</h4>

        <button
          className="secondary-button"
          type="button"
          onClick={handleAddMedicine}
        >
          + Add Medicine
        </button>

        <div className="list">
          {medications.length === 0 && (
            <p className="muted">No medicines listed yet.</p>
          )}
          {medications.map((m) => (
            <div key={m.id} className="list-item">
              <label className="field">
                <span>Name</span>
                <input
                  value={m.name}
                  onChange={(e) =>
                    updateMedication(m.id, "name", e.target.value)
                  }
                />
              </label>

              <label className="field">
                <span>Dose</span>
                <input
                  value={m.dose}
                  onChange={(e) =>
                    updateMedication(m.id, "dose", e.target.value)
                  }
                />
              </label>

              <label className="field">
                <span>Schedule</span>
                <input
                  value={m.schedule}
                  onChange={(e) =>
                    updateMedication(m.id, "schedule", e.target.value)
                  }
                />
              </label>

              <label className="field">
                <span>Tablets left</span>
                <input
                  type="number"
                  value={m.tabletsLeft}
                  onChange={(e) =>
                    updateMedication(
                      m.id,
                      "tabletsLeft",
                      Number(e.target.value || 0)
                    )
                  }
                />
              </label>

              <button
                className="secondary-button small"
                type="button"
                onClick={() => removeMedication(m.id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (step === 4) {
    content = (
      <div className="card">
        <h3>AC-5 — Add Insurance</h3>

        <label className="field">
          <span>Policy number</span>
          <input
            type="text"
            value={insurance.policyNumber}
            onChange={(e) =>
              setInsurance((prev) => ({
                ...prev,
                policyNumber: e.target.value,
              }))
            }
          />
        </label>

        <label className="field">
          <span>Expiry date</span>
          <input
            type="date"
            value={insurance.expiry}
            onChange={(e) =>
              setInsurance((prev) => ({
                ...prev,
                expiry: e.target.value,
              }))
            }
          />
        </label>

        <label className="field">
          <span>Insurance document (file name)</span>
          <input
            type="text"
            value={insurance.documentName}
            onChange={(e) =>
              setInsurance((prev) => ({
                ...prev,
                documentName: e.target.value,
              }))
            }
            placeholder="insurance.pdf"
          />
        </label>
      </div>
    );
  }

  if (step === 5) {
    content = (
      <div className="card">
        <h3>AC-6 — Preferences & Alerts</h3>

        <label className="field">
          <span>Routine appointment reminders</span>
          <select
            value={preferences.routineReminder}
            onChange={(e) =>
              setPreferences((p) => ({
                ...p,
                routineReminder: e.target.value,
              }))
            }
          >
            <option value="2m">Every 2 months</option>
            <option value="3m">Every 3 months</option>
            <option value="off">Off</option>
          </select>
        </label>

        <label className="field checkbox-field">
          <input
            type="checkbox"
            checked={preferences.refillAlert}
            onChange={(e) =>
              setPreferences((p) => ({
                ...p,
                refillAlert: e.target.checked,
              }))
            }
          />
          <span>Medicine refill alert</span>
        </label>

        <label className="field">
          <span>Inactivity alert if no usage for (hours)</span>
          <input
            type="number"
            value={preferences.inactivityHours}
            onChange={(e) =>
              setPreferences((p) => ({
                ...p,
                inactivityHours: e.target.value,
              }))
            }
          />
        </label>

        <div className="field">
          <span>SOS alert recipients</span>

          <label className="field">
            <span>Primary</span>
            <input
              type="text"
              value={preferences.sosRecipients.primary}
              onChange={(e) =>
                setPreferences((p) => ({
                  ...p,
                  sosRecipients: {
                    ...p.sosRecipients,
                    primary: e.target.value,
                  },
                }))
              }
            />
          </label>

          <label className="field">
            <span>Secondary (optional)</span>
            <input
              type="text"
              value={preferences.sosRecipients.secondary}
              onChange={(e) =>
                setPreferences((p) => ({
                  ...p,
                  sosRecipients: {
                    ...p.sosRecipients,
                    secondary: e.target.value,
                  },
                }))
              }
            />
          </label>
        </div>
      </div>
    );
  }

  if (step === 6) {
    content = (
      <div className="card">
        <h3>AC-7 — Set Security PIN</h3>
        <p className="muted">
          PIN is required for editing parent info, medicines, doctors, insurance
          and signing out.
        </p>

        <label className="field">
          <span>4–6 digit PIN</span>
          <input
            type="password"
            value={pin}
            maxLength={6}
            onChange={(e) => setPin(e.target.value)}
          />
        </label>

        <p className="muted">
          After finishing, please hand the phone to your parent. Their dashboard
          will load.
        </p>
      </div>
    );
  }

  if (step === 7) {
    content = (
      <div className="card">
        <h3>Review &amp; Finish Setup</h3>
        <p className="muted">
          Quick summary before finishing. You can still go back and edit.
        </p>

        <ul className="summary-list">
          <li>
            <strong>Parent:</strong> {parent.name || "Not set"} ({parent.age}{" "}
            yrs, {parent.gender || "N/A"})
          </li>
          <li>
            <strong>Conditions:</strong>{" "}
            {parent.conditions.length ? parent.conditions.join(", ") : "None"}
          </li>
          <li>
            <strong>Doctors linked:</strong>{" "}
            {linkedDoctors.length + manualDoctors.length}
          </li>
          <li>
            <strong>Medicines:</strong> {medications.length}
          </li>
          <li>
            <strong>Insurance:</strong>{" "}
            {insurance.policyNumber ? insurance.policyNumber : "Not added"}
          </li>
        </ul>
      </div>
    );
  }

  return (
    <div className="auth-page">
      <div className="auth-phone">
        {/* HEADER – matches Create Parent Account style */}
        <div className="auth-header">
          <button className="auth-back" onClick={back}>
            ←
          </button>

          <h1 className="auth-title">Adult Child Setup</h1>
          <p className="auth-sub">
            7 quick steps to set up your parent&apos;s care.
          </p>
          <p
            style={{
              marginTop: "0.3rem",
              fontSize: "0.9rem",
              color: "#666",
            }}
          >
            Step {step} of 7
          </p>
        </div>

        {/* BODY – card content + Next/Back buttons */}
        <div className="auth-body">
          {content}

          <div className="footer-nav" style={{ marginTop: "1rem" }}>
            <button className="secondary-button" type="button" onClick={back}>
              Back
            </button>

            <button className="primary-button" type="button" onClick={next}>
              {step === 7 ? "Finish Setup" : "Next"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AcSetup;
