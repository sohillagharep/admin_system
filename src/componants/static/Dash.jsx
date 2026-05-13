import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import logo from "../../assets/imges/logo.png";
import city from "../../assets/imges/city.png";
import st from "../../assets/imges/st.png";
import apolo from "../../assets/imges/apolo.png";

import {
  FaHospital,
  FaCalendarAlt,
  FaTachometerAlt,
  FaBell,
  FaCog,
  FaUsers,
  FaClipboardList,
  FaUserCircle
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const [showLogout, setShowLogout] = useState(false);

  const cards = [
    {
      title: "TOTAL HOSPITALS",
      value: "142",
      color: "primary",
      icon: <FaHospital className="text-primary" />,
      growth: "+4.6%"
    },
    {
      title: "ACTIVE USERS",
      value: "8.2k",
      color: "success",
      icon: <FaUsers className="text-success" />,
      growth: "+12%"
    },
    {
      title: "TOTAL BOOKINGS",
      value: "24.5k",
      color: "warning",
      icon: <FaClipboardList className="text-warning" />,
      growth: "-2.1%"
    }
  ];

  const partners = [
  {
    name: "City General Hospital",
    location: "New York",
    rating: "4.9",
    img: city
  },
  {
    name: "St. Jude Pediatrics",
    location: "London",
    rating: "4.8",
    img: st
  },
  {
    name: "Apollo Heart Center",
    location: "Singapore",
    rating: "5.0",
    img: apolo
  }
];

  const appointments = [
    {
      initials: "JD",
      patient: "John Doe",
      id: "ID: #49201",
      doctor: "Dr. Alicia Smith",
      facility: "City General Hospital",
      specialty: "NEUROLOGY",
      time: "Today, 14:30",
      type: "Remote Consultation",
      status: "Confirmed",
      badge: "success"
    },
    {
      initials: "MR",
      patient: "Maria Rodriguez",
      id: "ID: #49305",
      doctor: "Dr. Kevin Park",
      facility: "Apollo Heart Center",
      specialty: "CARDIOLOGY",
      time: "Oct 25, 09:15",
      type: "In-Person Visit",
      status: "In Progress",
      badge: "warning"
    },
    {
      initials: "SW",
      patient: "Samuel Wright",
      id: "ID: #49184",
      doctor: "Dr. Alicia Smith",
      facility: "City General Hospital",
      specialty: "GENERAL MEDICINE",
      time: "Oct 24, 16:45",
      type: "Emergency Walk-in",
      status: "Cancelled",
      badge: "danger"
    }
  ];

  return (
    <div className="d-flex bg-light">

      {/* Sidebar */}
      <div
        className="bg-white d-flex flex-column justify-content-between p-4 shadow-sm"
        style={{
          width: "250px",
          minHeight: "100vh",
          borderRight: "1px solid #eee"
        }}
      >
        <div>

          {/* Logo */}
          <div className="d-flex align-items-center gap-2 mb-4">
            <div
              style={{
                width: "50px",
                height: "50px"
              }}
            >
              <img
                src={logo}
                alt="logo"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain"
                }}
              />
            </div>

            <div>
              <h5 className="fw-bold text-primary mb-0">
                CarePoint
              </h5>

              <small
                className="text-muted"
                style={{
                  fontSize: "10px",
                  letterSpacing: "1px"
                }}
              >
                CLINICAL PRECISION
              </small>
            </div>
          </div>

          {/* Menu */}
          <ul className="nav flex-column mt-4">

            <li
              className="nav-item mb-2"
              style={{
                background: "#f4f7ff",
                borderRadius: "10px",
                padding: "12px",
                color: "#0d6efd",
                fontWeight: "600",
                cursor: "pointer"
              }}
            >
              <FaTachometerAlt className="me-2" />
              Dashboard
            </li>

            <li
              className="nav-item mb-2"
              style={{
                padding: "12px",
                cursor: "pointer",
                color: "#555"
              }}
              onClick={() => navigate("/Hospital")}
            >
              <FaHospital className="me-2" />
              Hospitals
            </li>

            <li
              className="nav-item"
              style={{
                padding: "12px",
                cursor: "pointer",
                color: "#555"
              }}
              onClick={() => navigate("/Logout")}
            >
              <FaCalendarAlt className="me-2" />
              Appointments
            </li>

          </ul>
        </div>

        {/* Bottom */}
        <div>

          <button
            className="btn btn-primary w-100 rounded-3 mb-4"
            onClick={() => navigate("/Add")}
          >
            + Add New Hospital
          </button>

          <div className="small text-muted mb-3">
            Support
          </div>

          <div className="small text-muted">
            Account
          </div>

        </div>
      </div>

      {/* Main */}
      <div className="flex-grow-1 p-4">

        {/* Header */}
        <div className="d-flex justify-content-end align-items-center mb-4 gap-3">

          <FaBell style={{ cursor: "pointer" }} />

          <FaCog style={{ cursor: "pointer" }} />

          <div className="text-end">
            <div className="fw-bold small">Admin</div>

            <small className="text-muted">
              Head Administrator
            </small>
          </div>

          <FaUserCircle size={30} />

          <span
            className="text-primary fw-bold"
            style={{ cursor: "pointer" }}
            onClick={() => setShowLogout(true)}
          >
            Logout
          </span>
        </div>

        {/* Cards */}
        <div className="row g-3">

          {cards.map((item, i) => (
            <div className="col-md-4" key={i}>

              <div
                className={`card border-0 shadow-sm border-start border-4 border-${item.color}`}
                style={{ borderRadius: "14px" }}
              >
                <div className="card-body d-flex justify-content-between align-items-center">

                  <div>
                    <small className="text-muted fw-semibold">
                      {item.title}
                    </small>

                    <div className="d-flex align-items-center gap-2">
                      <h1 className="fw-bold mb-0">
                        {item.value}
                      </h1>

                      <small
                        className={
                          item.growth.includes("-")
                            ? "text-danger"
                            : "text-success"
                        }
                      >
                        {item.growth}
                      </small>
                    </div>
                  </div>

                  <div style={{ fontSize: "22px" }}>
                    {item.icon}
                  </div>

                </div>
              </div>

            </div>
          ))}

        </div>

        {/* Charts + Partners */}
        <div className="row mt-4">

          {/* Booking Trends */}
          <div className="col-md-8">

            <div
              className="card border-0 shadow-sm p-4"
              style={{ borderRadius: "16px" }}
            >

              <div className="d-flex justify-content-between align-items-start">

                <div>
                  <h5 className="fw-bold mb-1">
                    Booking Trends
                  </h5>

                  <small className="text-muted">
                    Weekly patient appointment volume
                  </small>
                </div>

                <div
                  className="d-flex"
                  style={{
                    background: "#f3f5f9",
                    borderRadius: "10px",
                    overflow: "hidden"
                  }}
                >
                  <button
                    className="btn btn-sm bg-white fw-semibold"
                    style={{ borderRadius: "0" }}
                  >
                    Weekly
                  </button>

                  <button
                    className="btn btn-sm text-muted"
                    style={{ borderRadius: "0" }}
                  >
                    Monthly
                  </button>
                </div>

              </div>

              {/* Bars */}
              <div
                className="d-flex align-items-end justify-content-between mt-5"
                style={{ height: "230px" }}
              >
                {[70, 110, 80, 150, 200, 130, 100].map((h, i) => (

                  <div key={i} className="text-center">

                    <div
                      className={i === 4 ? "bg-primary" : "bg-secondary bg-opacity-25"}
                      style={{
                        width: "55px",
                        height: `${h}px`,
                        borderRadius: "8px",
                        position: "relative"
                      }}
                    >

                      {i === 4 && (
                        <span
                          className="badge bg-dark position-absolute top-0 start-50 translate-middle"
                        >
                          2.4k
                        </span>
                      )}

                    </div>

                    <small
                      className={`d-block mt-2 ${
                        i === 4
                          ? "text-primary fw-bold"
                          : "text-muted"
                      }`}
                    >
                      {["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"][i]}
                    </small>

                  </div>

                ))}
              </div>

            </div>

          </div>

          {/* Premium Partners */}
          <div className="col-md-4">

            <div
              className="card border-0 shadow-sm p-3"
              style={{ borderRadius: "16px" }}
            >

              <div className="d-flex justify-content-between align-items-center mb-3">

                <h5 className="fw-bold mb-0">
                  Premium Partners
                </h5>

                <small
                  className="text-primary fw-semibold"
                  style={{ cursor: "pointer" }}
                >
                  View All
                </small>

              </div>

              {partners.map((item, i) => (

                <div
                  key={i}
                  className="d-flex align-items-center mb-3 p-2 rounded-3"
                  style={{
                    border:
                      i === 2
                        ? "2px dashed #0d6efd"
                        : "1px solid transparent"
                  }}
                >

                  <img
                    src={item.img}
                    alt=""
                    className="rounded me-3"
                    style={{
                      width: "48px",
                      height: "48px",
                      objectFit: "cover"
                    }}
                  />

                  <div>
                    <div className="fw-bold small">
                      {item.name}
                    </div>

                    <small className="text-muted d-block">
                      {item.location} • {item.rating}
                    </small>

                    <small className="text-muted">
                      Rating
                    </small>
                  </div>

                </div>

              ))}

            </div>

          </div>

        </div>

        {/* Recent Appointments */}
        <div
          className="card border-0 shadow-sm mt-4"
          style={{ borderRadius: "16px" }}
        >
          <div className="card-body p-4">

            <h5 className="fw-bold mb-4">
              Recent Appointments
            </h5>

            <table className="table align-middle">

              <thead>
                <tr className="text-muted small">
                  <th>PATIENT</th>
                  <th>DOCTOR/FACILITY</th>
                  <th>SPECIALTY</th>
                  <th>TIME</th>
                  <th>STATUS</th>
                </tr>
              </thead>

              <tbody>

                {appointments.map((item, i) => (

                  <tr key={i}>

                    {/* Patient */}
                    <td>
                      <div className="d-flex align-items-center gap-3">

                        <div
                          className="rounded-circle d-flex align-items-center justify-content-center fw-bold"
                          style={{
                            width: "35px",
                            height: "35px",
                            background: "#eef2ff",
                            color: "#4f46e5",
                            fontSize: "12px"
                          }}
                        >
                          {item.initials}
                        </div>

                        <div>
                          <div className="fw-bold small">
                            {item.patient}
                          </div>

                          <small className="text-muted">
                            {item.id}
                          </small>
                        </div>

                      </div>
                    </td>

                    {/* Doctor */}
                    <td>
                      <div className="fw-semibold small">
                        {item.doctor}
                      </div>

                      <small className="text-muted">
                        {item.facility}
                      </small>
                    </td>

                    {/* Specialty */}
                    <td>
                      <span
                        className="badge bg-light text-dark"
                        style={{ fontSize: "10px" }}
                      >
                        {item.specialty}
                      </span>
                    </td>

                    {/* Time */}
                    <td>
                      <div className="fw-semibold small">
                        {item.time}
                      </div>

                      <small className="text-muted">
                        {item.type}
                      </small>
                    </td>

                    {/* Status */}
                    <td>
                      <span
                        className={`badge bg-${item.badge}`}
                      >
                        {item.status}
                      </span>
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

            <div className="text-end mt-3">

              <button className="btn btn-primary px-4 rounded-3">
                VIEW ALL APPOINTMENTS
              </button>

            </div>

          </div>
        </div>

      </div>

      {/* Logout Modal */}
      {showLogout && (
        <div
          className="modal d-block"
          style={{ background: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered">

            <div
              className="modal-content border-0 p-4 text-center"
              style={{ borderRadius: "18px" }}
            >

              <div
                style={{
                  width: "65px",
                  height: "65px",
                  background: "#fdecec",
                  borderRadius: "18px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 18px"
                }}
              >
                <span
                  style={{
                    fontSize: "26px",
                    color: "red"
                  }}
                >
                  ↪
                </span>
              </div>

              <h4 className="fw-bold">
                Confirm Logout
              </h4>

              <p className="text-muted mt-2">
                Are you sure you want to log out of the
                <b> CarePoint Admin </b>
                terminal? Any unsaved changes may be lost.
              </p>

              <div className="d-flex justify-content-center gap-2 mt-3">

                <button
                  className="btn btn-light px-4"
                  onClick={() => setShowLogout(false)}
                >
                  Cancel
                </button>

                <button
                  className="btn btn-danger px-4"
                  onClick={() => navigate("/Login")}
                >
                  Logout
                </button>

              </div>

              <small className="text-muted d-block mt-4">
                TERMINAL ID: CP-ADM-042 • CURRENT SESSION: 04:12:10
              </small>

            </div>

          </div>
        </div>
      )}
    </div>
  );
}