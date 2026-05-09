// src/App.jsx
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import TopBar from "./components/Layout/TopBar.jsx";

// Landing + auth choice screens
import Welcome from "./screens/Welcome.jsx";
import LoginChoice from "./screens/LoginChoice.jsx";
import SignupChoice from "./screens/SignupChoice.jsx";

// Adult child auth + setup
import AcLogin from "./screens/ac/AcLogin.jsx";
import AcSignup from "./screens/ac/AcSignup.jsx";
import AcSetup from "./screens/ac/AcSetup.jsx";

// Parent account creation + auth + daily flow
import ParentCreateAccount from "./screens/parent/ParentCreateAccount.jsx";
import ParentLogin from "./screens/parent/ParentLogin.jsx";
import ParentDashboard from "./screens/parent/ParentDashboard.jsx";
import SOS from "./screens/parent/SOS.jsx";
import SosSent from "./screens/parent/SosSent.jsx";
import HealthHubHome from "./screens/parent/HealthHubHome.jsx";
import HHMedicines from "./screens/parent/HHMedicines.jsx";
import HHAppointments from "./screens/parent/HHAppointments.jsx";
import HHHistory from "./screens/parent/HHHistory.jsx";
import HHInsurance from "./screens/parent/HHInsurance.jsx";
import DailyTasks from "./screens/parent/DailyTasks.jsx";

// Settings
import Settings from "./screens/Settings.jsx";
import SettingsEditInfo from "./screens/SettingsEditInfo.jsx";

const App = () => {
  return (
    <div className="app-root">
      <TopBar />

      <Routes>
        {/* 1) Landing page */}
        <Route path="/" element={<Welcome />} />

        {/* 2) Auth choice screens */}
        <Route path="/login" element={<LoginChoice />} />
        <Route path="/signup" element={<SignupChoice />} />

        {/* 3) Adult child auth + setup */}
        <Route path="/ac/login" element={<AcLogin />} />
        <Route path="/ac/signup" element={<AcSignup />} />
        <Route path="/ac/setup" element={<AcSetup />} />

        {/* 4) Parent account creation + login + daily flow */}
        <Route
          path="/parent/create-account"
          element={<ParentCreateAccount />}
        />
        <Route path="/parent/login" element={<ParentLogin />} />
        <Route path="/parent/dashboard" element={<ParentDashboard />} />
        <Route path="/parent/sos" element={<SOS />} />
        <Route path="/parent/sos-sent" element={<SosSent />} />

        {/* 5) HealthHub sections */}
        <Route path="/parent/healthhub" element={<HealthHubHome />} />
        <Route
          path="/parent/healthhub/medicines"
          element={<HHMedicines />}
        />
        <Route
          path="/parent/healthhub/appointments"
          element={<HHAppointments />}
        />
        <Route path="/parent/healthhub/history" element={<HHHistory />} />
        <Route
          path="/parent/healthhub/insurance"
          element={<HHInsurance />}
        />

        {/* 6) Daily tasks */}
        <Route path="/parent/daily-tasks" element={<DailyTasks />} />

        {/* 7) Settings */}
        <Route path="/settings" element={<Settings />} />
        <Route path="/settings/edit-info" element={<SettingsEditInfo />} />

        {/* Fallback: unknown paths go to landing */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
};

export default App;
