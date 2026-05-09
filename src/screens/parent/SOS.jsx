import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const SOS = () => {
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(5);
  const [active, setActive] = useState(true);

  useEffect(() => {
    if (!active) return;
    if (countdown <= 0) {
      handleSend();
      return;
    }

    const timer = setInterval(() => {
      setCountdown((c) => c - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [active, countdown]);

  const handleCancel = () => {
    setActive(false);
    navigate("/parent/dashboard", { replace: true });
  };

  const handleSend = () => {
    setActive(false);
    navigate("/parent/sos-sent", { replace: true });
  };

  return (
    <div className="page sos-page">
      <div className="content-center">
        <div className="card sos-card">
          <h2>Emergency SOS</h2>
          <p className="sos-text">
            Sending emergency SOS in{" "}
            <span className="sos-countdown">{countdown}</span> seconds…
          </p>
          <p className="muted">
            Alerts will be sent to your adult child and the nearest hospital,
            and a call will be placed.
          </p>
          <div className="button-group">
            <button className="secondary-button" onClick={handleCancel}>
              Cancel
            </button>
            <button className="primary-button" onClick={handleSend}>
              Send Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SOS;
