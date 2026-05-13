import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/imges/logo.png"

export default function CarePointLogin() {

  const navigate = useNavigate();

  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-light">
      <div
        className="card shadow p-4"
        style={{ width: "450px", borderRadius: "16px" }}
      >
        <div className="text-center mb-4">
          <div className="d-flex justify-content-center mb-3">
            <div
  className="d-flex align-items-center justify-content-center text-white"
  style={{
    width: "50px",
    height: "50px",
    borderRadius: "50%",
    
    
  }}
>
  <img
    src={logo}
    alt="Logo"
    style={{
      width: "100%",
      height: "100%",
      objectFit: "cover"
    }}
  />
</div>
          </div>

          <h4 className="fw-bold">CarePoint</h4>

          <p className="text-muted small">
            Clinical Precision Administration
          </p>
        </div>

        <div>
          <h6 className="fw-semibold">Secure Access</h6>

          <p className="text-muted small mb-3">
            Enter your credentials to manage the facility.
          </p>

          <div className="mb-3">
            <input
              type="email"
              className="form-control bg-light"
              placeholder="name@carepoint.com"
            />
          </div>

          <div className="mb-3">
            <input
              type="password"
              className="form-control bg-light"
              placeholder="********"
            />
          </div>

          <div className="d-flex justify-content-between align-items-center mb-3">
            <div className="form-check">
              <input className="form-check-input" type="checkbox" />

              <label className="form-check-label small">
                Remember this device
              </label>
            </div>

            <a href="#" className="small text-primary">
              Forgot Password?
            </a>
          </div>

          {/* الزر بعد التعديل */}
          <button
            className="btn btn-primary w-100"
            onClick={() => navigate("/dash")}
          >
            Login to CarePoint →
          </button>
        </div>

        <div className="mt-4 p-3 bg-light rounded small text-muted">
          <strong>Legal Notice:</strong> This system is for authorized
          clinical personnel only. All access and activity is logged and
          monitored. Unauthorized access attempts are subject to criminal
          prosecution.
        </div>

        <div className="d-flex justify-content-between mt-3 small text-muted">
          <span>Support Center</span>
          <span>Security Policy</span>
          <span>Status</span>
        </div>
      </div>
    </div>
  );
}