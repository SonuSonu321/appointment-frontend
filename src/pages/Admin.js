import React, { useState, useEffect } from "react";
import API from "../services/api";
import "./Dashboard.css";

function Admin() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [form, setForm] = useState({ name: "", specialization: "", fee: "", availableTime: "" });

  const fetchDoctors = async () => {
    try {
      const res = await API.get("/doctors");
      setDoctors(res.data);
    } catch {
      setErrorMsg("Failed to load doctors.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchDoctors(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const addDoctor = async () => {
    if (!form.name || !form.specialization || !form.fee || !form.availableTime) {
      setErrorMsg("Please fill all fields.");
      return;
    }
    setAdding(true);
    setErrorMsg("");
    try {
      const token = localStorage.getItem("token");
      await API.post("/doctors", form, { headers: { Authorization: `Bearer ${token}` } });
      setSuccessMsg("Doctor added successfully!");
      setForm({ name: "", specialization: "", fee: "", availableTime: "" });
      fetchDoctors();
      setTimeout(() => setSuccessMsg(""), 4000);
    } catch {
      setErrorMsg("Error adding doctor. Please try again.");
    } finally {
      setAdding(false);
    }
  };

  const deleteDoctor = async (id) => {
    if (!window.confirm("Are you sure you want to delete this doctor?")) return;
    try {
      const token = localStorage.getItem("token");
      await API.delete(`/doctors/${id}`, { headers: { Authorization: `Bearer ${token}` } });
      fetchDoctors();
    } catch {
      setErrorMsg("Failed to delete doctor.");
    }
  };

  return (
    <div className="dashboard">
      <h2>Admin Dashboard</h2>

      {successMsg && <div className="alert alert-success">✅ {successMsg}</div>}
      {errorMsg && <div className="alert alert-error">❌ {errorMsg}</div>}

      <div className="admin-grid">
        <div className="admin-form-card">
          <h3>Add New Doctor</h3>
          <div className="admin-form">
            <input name="name" placeholder="Doctor Name" value={form.name} onChange={handleChange} />
            <input name="specialization" placeholder="Specialization" value={form.specialization} onChange={handleChange} />
            <input name="fee" placeholder="Consultation Fee (₹)" value={form.fee} onChange={handleChange} />
            <input name="availableTime" placeholder="Available Time (e.g. 9AM - 5PM)" value={form.availableTime} onChange={handleChange} />
            <button className="btn-add" onClick={addDoctor} disabled={adding}>
              {adding ? "Adding..." : "Add Doctor"}
            </button>
          </div>
        </div>

        <div className="doctor-list-card">
          <h3>All Doctors ({doctors.length})</h3>
          {loading ? (
            <div className="loader-container">
              <div className="spinner"></div>
              <p>Loading...</p>
            </div>
          ) : doctors.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">👨‍⚕️</div>
              <p>No doctors added yet.</p>
            </div>
          ) : (
            doctors.map((doc) => (
              <div key={doc._id} className="doctor-list-item">
                <div className="doctor-info">
                  <strong>{doc.name}</strong>
                  <p>{doc.specialization} · ₹{doc.fee} · {doc.availableTime}</p>
                </div>
                <button className="btn-delete" onClick={() => deleteDoctor(doc._id)}>Delete</button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Admin;
