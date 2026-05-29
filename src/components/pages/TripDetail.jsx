import { useEffect, useRef, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { trips } from "../../data/tripsData";
import { authContext } from "../context/AuthContext";
import "./TripDetail.css";

const TripDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { user } = useContext(authContext);
  const sectionsRef = useRef([]);

  const trip = trips.find((t) => t.id === Number(id));

  // Scroll-reveal observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    const currentSections = sectionsRef.current;
    currentSections.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => {
      currentSections.forEach((el) => {
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const handleBook = () => {
    if (!user) {
      navigate("/auth");
    } else {
      navigate(`/booking/${id}`);
    }
  };

  // ── Trip not found ──
  if (!trip) {
    return (
      <div className="td-notfound">
        <div className="td-notfound-card">
          <span className="td-notfound-icon">🏔️</span>
          <h2 className="td-notfound-title">Trip Not Found</h2>
          <p className="td-notfound-text">
            The adventure you're looking for doesn't exist or may have been
            removed.
          </p>
          <button
            className="td-notfound-btn"
            onClick={() => navigate("/trips")}
          >
            ← Explore Trips
          </button>
        </div>
      </div>
    );
  }

  // Highlight icons — cycle through these
  const highlightIcons = ["✦", "◈", "❖", "✧", "⬡", "◆", "✶", "▣"];

  return (
    <div className="td-page">
      {/* ══════════════════ HERO BANNER ══════════════════ */}
      <section className="td-hero">
        <img src={trip.image} alt={trip.name} className="td-hero-img" />
        <div className="td-hero-overlay" />

        {/* Floating back button */}
        <button className="td-back-btn" onClick={() => navigate(-1)}>
          <span className="td-back-arrow">←</span>
          Back
        </button>

        {/* Hero bottom content */}
        <div className="td-hero-content">
          <p className="td-hero-destination">
            <span>📍</span> {trip.destination}
          </p>
          <h1 className="td-hero-title">{trip.name}</h1>

          <div className="td-hero-badges">
            <span className="td-badge td-badge--duration">
              🕐 {trip.duration}
            </span>
            <span className="td-badge td-badge--rating">
              ⭐ {trip.rating}
            </span>
            <span className="td-badge td-badge--difficulty">
              🏔️ {trip.difficulty}
            </span>
            <span className="td-badge td-badge--price">
              💰 ₹{trip.price.toLocaleString()}
            </span>
          </div>
        </div>
      </section>

      {/* ══════════════════ CONTENT GRID ══════════════════ */}
      <div className="td-content-wrap">
        {/* ── Left column ── */}
        <div className="td-left">
          {/* Overview */}
          <div
            className="td-section"
            ref={(el) => (sectionsRef.current[0] = el)}
          >
            <div className="td-section-label">
              <span className="td-section-label-line" />
              Overview
            </div>
            <h2 className="td-section-title">About This Trip</h2>
            <p className="td-section-text">{trip.overview}</p>
          </div>

          {/* Highlights */}
          <div
            className="td-section"
            ref={(el) => (sectionsRef.current[1] = el)}
          >
            <div className="td-section-label">
              <span className="td-section-label-line" />
              Highlights
            </div>
            <h2 className="td-section-title">Trip Highlights</h2>
            <div className="td-highlights-grid">
              {trip.highlights.map((h, i) => (
                <div className="td-highlight-card" key={i}>
                  <div className="td-highlight-icon">
                    {highlightIcons[i % highlightIcons.length]}
                  </div>
                  <p className="td-highlight-text">{h}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Itinerary */}
          <div
            className="td-section"
            ref={(el) => (sectionsRef.current[2] = el)}
          >
            <div className="td-section-label">
              <span className="td-section-label-line" />
              Itinerary
            </div>
            <h2 className="td-section-title">Day-by-Day Plan</h2>
            <div className="td-timeline">
              {trip.itinerary.map((item, index) => (
                <div className="td-timeline-item" key={index}>
                  <div className="td-timeline-dot" />
                  <p className="td-timeline-day">Day {item.day}</p>
                  <h4 className="td-timeline-title">{item.title}</h4>
                  <p className="td-timeline-desc">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Inclusions & Exclusions */}
          <div className="td-inc-exc-grid">
            <div
              className="td-inc-card"
              ref={(el) => (sectionsRef.current[3] = el)}
            >
              <h3 className="td-inc-card-title">
                <span>✅</span> Inclusions
              </h3>
              <ul className="td-inc-list">
                {trip.inclusions.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div
              className="td-exc-card"
              ref={(el) => (sectionsRef.current[4] = el)}
            >
              <h3 className="td-exc-card-title">
                <span>❌</span> Exclusions
              </h3>
              <ul className="td-exc-list">
                {trip.exclusions.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* ── Right sidebar ── */}
        <div
          className="td-sidebar"
          ref={(el) => (sectionsRef.current[5] = el)}
        >
          <div className="td-sidebar-card">
            <h3 className="td-sidebar-title">Quick Info</h3>

            <ul className="td-info-list">
              <li className="td-info-item">
                <div className="td-info-icon">📍</div>
                <div className="td-info-right">
                  <p className="td-info-label">Destination</p>
                  <p className="td-info-value">{trip.destination}</p>
                </div>
              </li>
              <li className="td-info-item">
                <div className="td-info-icon">🕐</div>
                <div className="td-info-right">
                  <p className="td-info-label">Duration</p>
                  <p className="td-info-value">{trip.duration}</p>
                </div>
              </li>
              <li className="td-info-item">
                <div className="td-info-icon">⭐</div>
                <div className="td-info-right">
                  <p className="td-info-label">Rating</p>
                  <p className="td-info-value">{trip.rating} / 5.0</p>
                </div>
              </li>
              <li className="td-info-item">
                <div className="td-info-icon">🏔️</div>
                <div className="td-info-right">
                  <p className="td-info-label">Difficulty</p>
                  <p className="td-info-value">{trip.difficulty}</p>
                </div>
              </li>
              <li className="td-info-item">
                <div className="td-info-icon">🌤️</div>
                <div className="td-info-right">
                  <p className="td-info-label">Best Time</p>
                  <p className="td-info-value">{trip.bestTimeToVisit}</p>
                </div>
              </li>
            </ul>

            <hr className="td-sidebar-divider" />

            {/* Price callout */}
            <div className="td-price-block">
              <span className="td-price-from">Starting from</span>
              <span className="td-price-amount">
                ₹{trip.price.toLocaleString()}
              </span>
              <span className="td-price-per">per person</span>
            </div>

            {/* CTA buttons */}
            <div className="td-cta-group">
              <button className="td-book-btn" onClick={handleBook}>
                <span>🎒 Book This Trip</span>
              </button>
              <button
                className="td-inquiry-btn"
                onClick={() => navigate(`/inquiry/${id}`)}
              >
                <span>💬 Send Inquiry</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TripDetail;
