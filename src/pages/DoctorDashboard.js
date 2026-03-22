import React, { useEffect, useState } from "react";
import API from "../services/api";
import "./Dashboard.css";

function DoctorDashboard() {
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    API.get("/doctors")
      .then((res) => setDoctors(res.data))
      .catch(() => setError("Failed to load doctors."))
      .finally(() => setFetching(false));
  }, []);

  const fetchAppointments = async () => {
    if (!selectedDoctor) return;
    setLoading(true);
    setError("");
    try {
      const res = await API.get(`/appointments/${selectedDoctor}`);
      setAppointments(res.data);
    } catch {
      setError("Failed to load appointments.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard">
      <h2>Doctor Dashboard</h2>

      {error && <div className="alert alert-error">❌ {error}</div>}

      <div className="doctor-search">
        {fetching ? (
          <div className="spinner" style={{ width: 24, height: 24 }}></div>
        ) : (
          <select
            className="doctor-select"
            value={selectedDoctor}
            onChange={(e) => setSelectedDoctor(e.target.value)}
          >
            <option value="">-- Select a Doctor --</option>
            {doctors.map((doc) => (
              <option key={doc._id} value={doc._id}>
                {doc.name} — {doc.specialization}
              </option>
            ))}
          </select>
        )}
        <button className="btn-search" onClick={fetchAppointments} disabled={!selectedDoctor}>
          View Appointments
        </button>
      </div>

      <h3>Appointments</h3>

      {loading ? (
        <div className="loader-container">
          <div className="spinner"></div>
          <p>Loading appointments...</p>
        </div>
      ) : appointments.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🩺</div>
          <p>Select a doctor to view their appointments.</p>
        </div>
      ) : (
        appointments.map((app) => (
          <div key={app._id} className="appointment-card">
            <p><b>Patient:</b> {app.userName}</p>
            <p><b>Email:</b> {app.email}</p>
            <p><b>Mobile:</b> {app.mobile}</p>
            <p><b>Time:</b> {app.time}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default DoctorDashboard;
