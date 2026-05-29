import { useState, useEffect, useRef, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { trips } from "../../data/tripsData";
import { authContext } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../../firebase/config";
import "./Inquiry.css";

const Inquiry = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(authContext);
  const { showToast } = useToast();
  const sectionsRef = useRef([]);

  const trip = trips.find((t) => t.id === Number(id));

  const [formData, setFormData] = useState({
    name: user?.displayName || "",
    email: user?.email || "",
    subject: "general",
    message: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Scroll to top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  // Scroll-reveal
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.1 }
    );

    const els = sectionsRef.current;
    els.forEach((el) => el && observer.observe(el));
    return () => els.forEach((el) => el && observer.unobserve(el));
  }, []);

  const handleChange = (field, e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await addDoc(collection(db, "inquiries"), {
        userId: user?.uid || null,
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
        tripId: id,
        tripName: trip.name,
        tripDestination: trip.destination,
        createdAt: serverTimestamp(),
      });

      setSubmitted(true);
      showToast("Inquiry sent! We'll get back to you soon.", "booking");
    } catch (error) {
      console.error("Inquiry error:", error);
      showToast("Failed to send inquiry. Please try again.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  // Trip not found
  if (!trip) {
    return (
      <div className="td-notfound">
        <div className="td-notfound-card">
          <span className="td-notfound-icon">🏔️</span>
          <h2 className="td-notfound-title">Trip Not Found</h2>
          <p className="td-notfound-text">
            The trip you're looking for doesn't exist.
          </p>
          <button className="td-notfound-btn" onClick={() => navigate("/trips")}>
            ← Explore Trips
          </button>
        </div>
      </div>
    );
  }

  const subjectOptions = [
    { value: "general", label: "General Inquiry" },
    { value: "pricing", label: "Pricing & Packages" },
    { value: "customization", label: "Trip Customization" },
    { value: "group", label: "Group Booking" },
    { value: "availability", label: "Availability & Dates" },
    { value: "other", label: "Other" },
  ];

  return (
    <div className="inq-page">
      {/* Back button */}
      <button className="inq-back-btn" onClick={() => navigate(-1)}>
        <span className="inq-back-arrow">←</span>
        Back
      </button>

      {/* ── Page heading ── */}
      <div className="inq-heading" ref={(el) => (sectionsRef.current[0] = el)}>
        <span className="inq-heading-icon">💬</span>
        <h1 className="inq-heading-title">Send an Inquiry</h1>
        <p className="inq-heading-subtitle">
          Got questions about this trip? Drop us a message and our travel
          experts will respond within 24 hours.
        </p>
      </div>

      {/* ── Main card ── */}
      <div className="inq-card" ref={(el) => (sectionsRef.current[1] = el)}>
        {/* Trip preview strip */}
        <div className="inq-trip-strip">
          <img
            src={trip.image}
            alt={trip.name}
            className="inq-trip-thumb"
          />
          <div className="inq-trip-info">
            <h3 className="inq-trip-name">{trip.name}</h3>
            <p className="inq-trip-dest">📍 {trip.destination}</p>
          </div>
          <span className="inq-trip-price">
            ₹{trip.price.toLocaleString()}
          </span>
        </div>

        {/* Form or Success */}
        {!submitted ? (
          <div className="inq-form-body">
            <form onSubmit={handleSubmit}>
              {/* Name + Email side by side */}
              <div className="inq-row">
                <div className="inq-field">
                  <label className="inq-field-label">Name</label>
                  <input
                    type="text"
                    className="inq-field-input"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={(e) => handleChange("name", e)}
                    required
                  />
                </div>
                <div className="inq-field">
                  <label className="inq-field-label">Email</label>
                  <input
                    type="email"
                    className="inq-field-input"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e)}
                    required
                  />
                </div>
              </div>

              {/* Subject — full width */}
              <div className="inq-row">
                <div className="inq-field">
                  <label className="inq-field-label">Subject</label>
                  <select
                    className="inq-field-select"
                    value={formData.subject}
                    onChange={(e) => handleChange("subject", e)}
                  >
                    {subjectOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Message */}
              <div className="inq-row">
                <div className="inq-field">
                  <label className="inq-field-label">Message</label>
                  <textarea
                    className="inq-field-textarea"
                    placeholder="Tell us what you'd like to know..."
                    value={formData.message}
                    onChange={(e) => handleChange("message", e)}
                    required
                  />
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="inq-submit-btn"
                disabled={submitting}
              >
                <span>{submitting ? "Sending..." : "Send Inquiry →"}</span>
              </button>
            </form>

            <p className="inq-note">🔒 Your information is safe and never shared.</p>
          </div>
        ) : (
          /* ── Success ── */
          <div className="inq-success">
            <span className="inq-success-icon">✅</span>
            <h2 className="inq-success-title">Inquiry Sent!</h2>
            <p className="inq-success-text">
              Thanks for reaching out about <strong>{trip.name}</strong>.
              <br />
              Our team will respond within 24 hours.
            </p>
            <div className="inq-success-actions">
              <button
                className="inq-success-btn inq-success-btn--primary"
                onClick={() => navigate("/trips")}
              >
                🌍 Explore Trips
              </button>
              <button
                className="inq-success-btn inq-success-btn--secondary"
                onClick={() => navigate(`/trip/${id}`)}
              >
                ← Back to Trip
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Inquiry;
