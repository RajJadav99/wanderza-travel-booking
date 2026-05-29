import { useContext, useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { trips } from "../../data/tripsData";
import { authContext } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../../firebase/config";
import "./BookTrip.css";

const BookTrip = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(authContext);
  const { showToast } = useToast();
  const sectionsRef = useRef([]);

  const selectedTrip = trips.find((t) => t.id === Number(id));

  const [formData, setFormData] = useState({
    name: user?.displayName || "",
    email: user?.email || "",
    phone: "",
    totalPerson: 1,
    specialRequest: "",
    tripDate: "",
  });

  // Grand total computed
  const grandTotal = selectedTrip
    ? formData.totalPerson * selectedTrip.price
    : 0;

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

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const adjustPersons = (delta) => {
    setFormData((prev) => ({
      ...prev,
      totalPerson: Math.max(1, Number(prev.totalPerson) + delta),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addDoc(collection(db, "bookings"), {
        userId: user.uid,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        tripDate: formData.tripDate,
        specialRequest: formData.specialRequest,
        totalPerson: formData.totalPerson,
        grandTotal: grandTotal,
        tripId: id,
        tripName: selectedTrip.name,
        tripPrice: selectedTrip.price,
        createdAt: serverTimestamp(),
      });

      showToast(`"${selectedTrip.name}" booked successfully!`, "booking");
      navigate("/trips");
    } catch (error) {
      console.log("Booking error:", error);
    }
  };

  // ── Not found ──
  if (!selectedTrip) {
    return (
      <div className="bt-notfound">
        <div className="bt-notfound-card">
          <span className="bt-notfound-icon">🏔️</span>
          <h2 className="bt-notfound-title">Trip Not Found</h2>
          <p className="bt-notfound-text">
            The trip you're trying to book doesn't exist.
          </p>
          <button className="bt-notfound-btn" onClick={() => navigate(-1)}>
            ← Go Back
          </button>
        </div>
      </div>
    );
  }

  // Determine which form step is "active" for visual indicator
  const hasPersonalInfo = formData.name && formData.email;
  const hasTripDetails = formData.tripDate && formData.phone;

  return (
    <div className="bt-page">
      {/* ══════════════════ COMPACT HERO ══════════════════ */}
      <section className="bt-hero">
        <img
          src={selectedTrip.image}
          alt={selectedTrip.name}
          className="bt-hero-img"
        />
        <div className="bt-hero-overlay" />

        <button className="bt-back-btn" onClick={() => navigate(-1)}>
          <span className="bt-back-arrow">←</span>
          Back
        </button>

        <div className="bt-hero-content">
          <div className="bt-hero-tag">
            <span className="bt-hero-tag-line" />
            Book Your Trip
          </div>
          <h1 className="bt-hero-title">{selectedTrip.name}</h1>
          <p className="bt-hero-dest">📍 {selectedTrip.destination}</p>
        </div>
      </section>

      {/* ══════════════════ CONTENT GRID ══════════════════ */}
      <div className="bt-content-wrap">
        {/* ── Left — Form Panel ── */}
        <div
          className="bt-form-panel"
          ref={(el) => (sectionsRef.current[0] = el)}
        >
          {/* Header */}
          <div className="bt-form-header">
            <div className="bt-form-label">
              <span className="bt-form-label-line" />
              Booking Details
            </div>
            <h2 className="bt-form-title">Complete Your Reservation</h2>
            <p className="bt-form-desc">
              Fill in your details to secure your spot on this trip.
            </p>
          </div>

          {/* Step indicators */}
          <div className="bt-steps">
            <div
              className={`bt-step ${
                hasPersonalInfo ? "bt-step--done" : "bt-step--active"
              }`}
            >
              <span className="bt-step-number">
                {hasPersonalInfo ? "✓" : "1"}
              </span>
              <span className="bt-step-text">Personal Info</span>
            </div>
            <div
              className={`bt-step ${
                hasTripDetails
                  ? "bt-step--done"
                  : hasPersonalInfo
                  ? "bt-step--active"
                  : ""
              }`}
            >
              <span className="bt-step-number">
                {hasTripDetails ? "✓" : "2"}
              </span>
              <span className="bt-step-text">Trip Details</span>
            </div>
            <div
              className={`bt-step ${
                hasPersonalInfo && hasTripDetails ? "bt-step--active" : ""
              }`}
            >
              <span className="bt-step-number">3</span>
              <span className="bt-step-text">Confirm</span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <div className="bt-form-grid">
              {/* Name */}
              <div className="bt-field">
                <label className="bt-field-label">
                  <span className="bt-field-label-icon">👤</span> Full Name
                </label>
                <input
                  type="text"
                  className="bt-field-input"
                  placeholder="Your full name"
                  value={formData.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                  required
                />
              </div>

              {/* Email */}
              <div className="bt-field">
                <label className="bt-field-label">
                  <span className="bt-field-label-icon">✉️</span> Email
                </label>
                <input
                  type="email"
                  className="bt-field-input"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  required
                />
              </div>

              {/* Phone */}
              <div className="bt-field">
                <label className="bt-field-label">
                  <span className="bt-field-label-icon">📱</span> Phone
                </label>
                <input
                  type="tel"
                  className="bt-field-input"
                  placeholder="+91 98765 43210"
                  value={formData.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  required
                />
              </div>

              {/* Trip Date */}
              <div className="bt-field">
                <label className="bt-field-label">
                  <span className="bt-field-label-icon">📅</span> Trip Date
                </label>
                <input
                  type="date"
                  className="bt-field-input"
                  value={formData.tripDate}
                  onChange={(e) => handleChange("tripDate", e.target.value)}
                  required
                />
              </div>

              {/* Persons */}
              <div className="bt-field">
                <label className="bt-field-label">
                  <span className="bt-field-label-icon">👥</span> Total Persons
                </label>
                <div className="bt-persons-wrap">
                  <button
                    type="button"
                    className="bt-persons-btn"
                    onClick={() => adjustPersons(-1)}
                  >
                    −
                  </button>
                  <input
                    type="number"
                    className="bt-persons-value"
                    min="1"
                    value={formData.totalPerson}
                    onChange={(e) =>
                      handleChange(
                        "totalPerson",
                        Math.max(1, Number(e.target.value))
                      )
                    }
                    required
                  />
                  <button
                    type="button"
                    className="bt-persons-btn"
                    onClick={() => adjustPersons(1)}
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Special Request */}
              <div className="bt-field bt-field--full">
                <label className="bt-field-label">
                  <span className="bt-field-label-icon">📝</span> Special
                  Request
                </label>
                <textarea
                  className="bt-field-textarea"
                  placeholder="Any dietary restrictions, room preferences, or special needs? (Optional)"
                  value={formData.specialRequest}
                  onChange={(e) =>
                    handleChange("specialRequest", e.target.value)
                  }
                />
              </div>

              {/* Submit */}
              <div className="bt-field bt-field--full">
                <button type="submit" className="bt-submit-btn">
                  <span>✓ Confirm Booking</span>
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* ── Right — Order Summary ── */}
        <div
          className="bt-sidebar"
          ref={(el) => (sectionsRef.current[1] = el)}
        >
          <div className="bt-sidebar-card">
            {/* Trip image */}
            <div className="bt-sidebar-img-wrap">
              <img
                src={selectedTrip.image}
                alt={selectedTrip.name}
                className="bt-sidebar-img"
              />
              <div className="bt-sidebar-img-fade" />
            </div>

            <div className="bt-sidebar-body">
              <h3 className="bt-sidebar-trip-name">{selectedTrip.name}</h3>
              <p className="bt-sidebar-dest">📍 {selectedTrip.destination}</p>

              {/* Trip details */}
              <ul className="bt-sidebar-details">
                <li className="bt-sidebar-detail">
                  <span className="bt-sidebar-detail-label">Duration</span>
                  <span className="bt-sidebar-detail-value">
                    {selectedTrip.duration}
                  </span>
                </li>
                <li className="bt-sidebar-detail">
                  <span className="bt-sidebar-detail-label">Rating</span>
                  <span className="bt-sidebar-detail-value">
                    ⭐ {selectedTrip.rating}
                  </span>
                </li>
                <li className="bt-sidebar-detail">
                  <span className="bt-sidebar-detail-label">Difficulty</span>
                  <span className="bt-sidebar-detail-value">
                    {selectedTrip.difficulty}
                  </span>
                </li>
              </ul>

              <hr className="bt-sidebar-divider" />

              {/* Price breakdown */}
              <div className="bt-price-breakdown">
                <div className="bt-price-row">
                  <span className="bt-price-row-label">Price per person</span>
                  <span className="bt-price-row-value">
                    ₹{selectedTrip.price.toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="bt-price-row">
                  <span className="bt-price-row-label">Persons</span>
                  <span className="bt-price-row-value">
                    × {formData.totalPerson}
                  </span>
                </div>
              </div>

              {/* Grand total */}
              <div className="bt-grand-total">
                <span className="bt-grand-total-label">Grand Total</span>
                <span className="bt-grand-total-value">
                  ₹{grandTotal.toLocaleString("en-IN")}
                </span>
              </div>

              {/* Secure note */}
              <div className="bt-sidebar-secure">
                <span className="bt-sidebar-secure-icon">🔒</span>
                <p className="bt-sidebar-secure-text">
                  Your booking is secured with encrypted data. No hidden
                  charges.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookTrip;
