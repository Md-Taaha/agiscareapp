// src/screens/parent/ParentLogin.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext.jsx";

const ParentLogin = () => {
  const navigate = useNavigate();
  const { parent, pin, isParentSetup } = useApp();
  const [enteredPhone, setEnteredPhone] = useState("");
  const [enteredPin, setEnteredPin] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Check if account is set up
    if (!isParentSetup || !parent.phone) {
      alert("No parent account found on this device. Please create an account first.");
      return;
    }

    // Phone validation
    if (enteredPhone !== parent.phone) {
      alert("Phone number does not match the registered parent account.");
      return;
    }

    // PIN validation (optional but recommended since field is there)
    if (pin && enteredPin !== pin) {
      alert("Incorrect PIN/Password.");
      return;
    }

    // Success
    navigate("/parent/dashboard");
  };

  return (
    <div className="auth-page">
      <div className="auth-phone">
        {/* HEADER */}
        <div className="auth-header">
          <button className="auth-back" onClick={() => navigate(-1)}>
            ←
          </button>

          <h1 className="auth-title">Parent Login</h1>
          <p className="auth-sub">Welcome back! Please login to continue.</p>
        </div>

        {/* FORM */}
        <form className="auth-body" onSubmit={handleSubmit}>
          {/* Phone number input + validation */}
          <div className="auth-field">
            <label className="auth-label">Parent Mobile Number</label>
            <input
              className="auth-input"
              type="tel"
              placeholder="10-digit mobile number"
              maxLength="10"
              inputMode="numeric"
              required
              value={enteredPhone}
              onInput={(e) => {
                const digits = e.target.value.replace(/\D/g, "");
                setEnteredPhone(digits);
              }}
            />
          </div>

          {/* Password */}
          <div className="auth-field">
            <label className="auth-label">Parent Password / PIN</label>
            <input
              className="auth-input"
              type="password"
              placeholder="Enter PIN"
              required
              value={enteredPin}
              onChange={(e) => setEnteredPin(e.target.value)}
            />
          </div>

          <button type="submit" className="auth-main-button">
            Login
          </button>

          <button
            type="button"
            className="auth-link-button"
            onClick={() => alert("Forgot password flow coming soon")}
          >
            Forgot Password
          </button>

          <p className="auth-or">Or continue with Social Accounts</p>

          <div className="auth-social-row">
            <button type="button" className="auth-social">G</button>
            <button type="button" className="auth-social">f</button>
            <button type="button" className="auth-social"></button>
            <button type="button" className="auth-social">t</button>
          </div>

          <p className="auth-footer-text">
            Don&apos;t have an account?{" "}
            <button
              type="button"
              className="auth-inline-link"
              onClick={() => navigate("/parent/create-account")}
            >
              Create Now
            </button>
          </p>
        </form>
      </div>
    </div>
  );
};

export default ParentLogin;
