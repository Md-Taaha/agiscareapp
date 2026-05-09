// src/screens/ac/AcLogin.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

const AcLogin = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Demo: after login, go to AC setup (or wherever you want)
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

          {/* 🔹 Updated title */}
          <h1 className="auth-title">Adult Child Login</h1>

          <p className="auth-sub">
            Welcome back! Please login to continue.
          </p>
        </div>

        {/* FORM */}
        <form className="auth-body" onSubmit={handleSubmit}>
          <div className="auth-field">
            <label className="auth-label">Email Address</label>
            <input
              className="auth-input"
              type="email"
              placeholder="Your email address"
              required
            />
          </div>

          <div className="auth-field">
            <label className="auth-label">Password</label>
            <input
              className="auth-input"
              type="password"
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" className="auth-main-button">
            Login
          </button>

          <button
            type="button"
            className="auth-link-button"
            onClick={() => window.alert("Forgot password flow (demo)")}
          >
            Forgot Password
          </button>

          <p className="auth-or">Or continue with Social Accounts</p>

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

          <p className="auth-footer-text">
            Don&apos;t have an account?{" "}
            <button
              type="button"
              className="auth-inline-link"
              onClick={() => navigate("/ac/signup")}
            >
              Create Now
            </button>
          </p>
        </form>
      </div>
    </div>
  );
};

export default AcLogin;
