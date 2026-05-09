// src/screens/parent/ParentCreateAccount.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const ParentCreateAccount = () => {
  const navigate = useNavigate();
  const [phone, setPhone] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (phone.length !== 10) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }

    // After creating parent account → go to the existing setup flow
    navigate("/ac/setup");
  };

  return (
    <div className="auth-page">
      <div className="auth-phone">
        {/* HEADER */}
        <div className="auth-header">
          <button className="auth-back" onClick={() => navigate(-1)}>
            ←
          </button>

          <h1 className="auth-title">Create Parent Account</h1>
          <p className="auth-sub">
            Add your parent&apos;s details so we can keep them safe and connected.
          </p>
        </div>

        {/* FORM */}
        <form className="auth-body" onSubmit={handleSubmit}>
          {/* Parent name */}
          <div className="auth-field">
            <label className="auth-label">Parent Name</label>
            <input
              className="auth-input"
              type="text"
              placeholder="Your parent&apos;s full name"
              required
            />
          </div>

          {/* Parent mobile number (10 digits) */}
          <div className="auth-field">
            <label className="auth-label">Parent Mobile Number</label>
            <input
              className="auth-input"
              type="tel"
              placeholder="10-digit mobile number"
              maxLength="10"
              inputMode="numeric"
              required
              value={phone}
              onInput={(e) => {
                const digits = e.target.value.replace(/\D/g, "");
                setPhone(digits);
              }}
            />
          </div>

          {/* Optional: PIN / password for parent app use */}
          <div className="auth-field">
            <label className="auth-label">Parent PIN / Password</label>
            <input
              className="auth-input"
              type="password"
              placeholder="Set a simple PIN or password"
              required
            />
          </div>

          {/* Main button */}
          <button type="submit" className="auth-main-button">
            Create Parent Account
          </button>

          {/* Footer link */}
          <p className="auth-footer-text">
            You can adjust parent details later from Settings.
          </p>
        </form>
      </div>
    </div>
  );
};

export default ParentCreateAccount;
