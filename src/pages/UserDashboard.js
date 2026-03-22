import React, { useEffect, useState } from "react";
import API from "../services/api";
import "./Dashboard.css";

function UserDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      fetchAppointments(user.email);
    } else {
      setLoading(false);
      setError("User not found. Please login again.");
    }
  }, []);

  const fetchAppointments = async (email) => {
    try {
      const res = await API.get(`/appointments/user/${email}`);
      setAppointments(res.data);
    } catch {
      setError("Failed to load appointments.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard">
      <h2>My Appointments</h2>

      {loading ? (
        <div className="loader-container">
          <div className="spinner"></div>
          <p>Loading your appointments...</p>
        </div>
      ) : error ? (
        <div className="alert alert-error">❌ {error}</div>
      ) : appointments.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📅</div>
          <p>No appointments found. Book one from the home page!</p>
        </div>
      ) : (
        appointments.map((app) => (
          <div key={app._id} className="appointment-card">
            <p><b>Doctor:</b> {app.doctorId?.name}</p>
            <p><b>Specialization:</b> {app.doctorId?.specialization}</p>
            <p><b>Time:</b> {app.time}</p>
            <p><b>Email:</b> {app.email}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default UserDashboard;
