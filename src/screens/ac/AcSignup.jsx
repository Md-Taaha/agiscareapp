// src/screens/ac/AcSignup.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const AcSignup = () => {
  const navigate = useNavigate();
  const [phone, setPhone] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (phone.length !== 10) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }

    // ✅ After adult child account is created, go to Create Parent Account
    navigate("/parent/create-account");
  };

  return (
    <div className="auth-page">
      <div className="auth-phone">
        {/* HEADER */}
        <div className="auth-header">
          <button className="auth-back" onClick={() => navigate(-1)}>
            ←
          </button>

          <h1 className="auth-title">Create Adult Child Account</h1>
          <p className="auth-sub">
            Enter your information below or continue with a social account.
          </p>
        </div>

        {/* FORM */}
        <form className="auth-body" onSubmit={handleSubmit}>
          {/* Email */}
          <div className="auth-field">
            <label className="auth-label">Email Address</label>
            <input
              className="auth-input"
              type="email"
              placeholder="Your email address"
              required
            />
          </div>

          {/* Mobile Number (10 digits) */}
          <div className="auth-field">
            <label className="auth-label">Mobile Number</label>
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

          {/* Password */}
          <div className="auth-field">
            <label className="auth-label">Password</label>
            <input
              className="auth-input"
              type="password"
              placeholder="Create password"
              required
            />
          </div>

          {/* Main button */}
          <button type="submit" className="auth-main-button">
            Create Account
          </button>

          {/* Social accounts */}
          <p className="auth-or">Or register with Social Accounts</p>

          <div className="auth-social-row">
            <button type="button" className="auth-social">
              G
            </button>
            <button type="button" className="auth-social">
              f
            </button>
            <button type="button" className="auth-social">
              
            </button>
            <button type="button" className="auth-social">
              t
            </button>
          </div>

          {/* Footer link */}
          <p className="auth-footer-text">
            Already have an account?{" "}
            <button
              type="button"
              className="auth-inline-link"
              onClick={() => navigate("/ac/login")}
            >
              Login Now
            </button>
          </p>
        </form>
      </div>
    </div>
  );
};

export default AcSignup;
