import React from "react";
import { useApp } from "../../context/AppContext.jsx";

const HHInsurance = () => {
  const { insurance } = useApp();

  const hasPolicy = !!insurance.policyNumber;

  return (
    <div className="page">
      <div className="content">
        <div className="card">
          <h2>Insurance</h2>
          {hasPolicy ? (
            <>
              <div className="list-item">
                <div>
                  <strong>Policy number:</strong> {insurance.policyNumber}
                </div>
                <div>
                  <strong>Expiry:</strong> {insurance.expiry || "N/A"}
                </div>
                <div>
                  <strong>Document:</strong>{" "}
                  {insurance.documentName || "Uploaded document"}
                </div>
              </div>
              <div className="button-group">
                <button
                  className="secondary-button"
                  onClick={() => window.alert("Viewing document (demo).")}
                >
                  View
                </button>
                <button
                  className="secondary-button"
                  onClick={() => window.alert("Sharing document (demo).")}
                >
                  Share
                </button>
                <button
                  className="secondary-button"
                  onClick={() => window.alert("Downloading document (demo).")}
                >
                  Download
                </button>
              </div>
            </>
          ) : (
            <p className="muted">
              Ask your adult child to upload insurance information.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default HHInsurance;
