import React, { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import "./Home.css";

// Rotating doctor images from Unsplash
const DOCTOR_IMAGES = [
  "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80",
  "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80",
  "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&q=80",
  "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&q=80",
  "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?w=400&q=80",
  "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&q=80",
];

function Home() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [booking, setBooking] = useState(null);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [form, setForm] = useState({ userName: "", email: "", mobile: "", time: "" });

  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  useEffect(() => {
    if (token) {
      setLoading(true);
      API.get("/doctors")
        .then((res) => setDoctors(res.data))
        .catch(() => setErrorMsg("Failed to load doctors. Please try again."))
        .finally(() => setLoading(false));
    }
  }, [token]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const bookAppointment = async (doctorId) => {
    if (!form.userName || !form.email || !form.mobile || !form.time) {
      setErrorMsg("Please fill all fields before booking.");
      return;
    }
    setErrorMsg("");
    setBooking(doctorId);
    try {
      await API.post("/appointments", { ...form, doctorId });
      setSuccessMsg("Appointment booked successfully!");
      setForm({ userName: "", email: "", mobile: "", time: "" });
      setTimeout(() => setSuccessMsg(""), 4000);
    } catch {
      setErrorMsg("Failed to book appointment. Please try again.");
    } finally {
      setBooking(null);
    }
  };

  if (!token) {
    return (
      <div>
        <div className="hero">
          <div className="hero-content">
            <h1>🏥 Book Your Appointment</h1>
            <p>Find top doctors and book appointments easily — all in one place.</p>
            <div className="hero-buttons">
              <button className="btn-primary" onClick={() => navigate("/login")}>Login</button>
              <button className="btn-outline" onClick={() => navigate("/register")}>Register</button>
            </div>
          </div>
          <img
            className="hero-bg-image"
            src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=1400&q=80"
            alt="hospital background"
          />
        </div>
        <div className="features-section">
          <div className="feature-card">
            <div className="feature-icon">👨‍⚕️</div>
            <h3>Top Doctors</h3>
            <p>Browse verified specialists across all medical fields.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📅</div>
            <h3>Easy Booking</h3>
            <p>Book appointments in seconds, no phone calls needed.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Secure & Private</h3>
            <p>Your health data is safe and always confidential.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Instant Confirmation</h3>
            <p>Get confirmed appointments instantly, no waiting.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-section">
      <h1>Book an Appointment</h1>

      {successMsg && <div className="alert alert-success">✅ {successMsg}</div>}
      {errorMsg && <div className="alert alert-error">❌ {errorMsg}</div>}

      <div className="booking-form">
        <input name="userName" placeholder="Your Name" value={form.userName} onChange={handleChange} />
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
        <input name="mobile" placeholder="Mobile Number" value={form.mobile} onChange={handleChange} />
        <input name="time" placeholder="Preferred Time (e.g. 10AM)" value={form.time} onChange={handleChange} />
      </div>

      <p className="section-title">Available Doctors</p>

      {loading ? (
        <div className="loader-container">
          <div className="spinner"></div>
          <p>Loading doctors...</p>
        </div>
      ) : doctors.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">👨‍⚕️</div>
          <p>No doctors available at the moment.</p>
        </div>
      ) : (
        <div className="doctors-grid">
          {doctors.map((doc, index) => (
            <div key={doc._id} className="doctor-card">
              <img
                className="doctor-card-image"
                src={DOCTOR_IMAGES[index % DOCTOR_IMAGES.length]}
                alt={doc.name}
                onError={(e) => { e.target.style.display = "none"; }}
              />
              <div className="doctor-card-body">
                <h3>{doc.name}</h3>
                <span className="badge">{doc.specialization}</span>
                <p>💰 Fee: ₹{doc.fee}</p>
                <p>🕐 Available: {doc.availableTime}</p>
                <button
                  className="btn-book"
                  onClick={() => bookAppointment(doc._id)}
                  disabled={booking === doc._id}
                >
                  {booking === doc._id ? "Booking..." : "Book Appointment"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
