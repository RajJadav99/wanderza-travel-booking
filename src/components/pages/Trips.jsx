import { useEffect, useRef } from "react";
import { trips } from "../../data/tripsData";
import { useNavigate } from "react-router-dom";
import "./Trips.css";

const Trips = () => {
  const navigate = useNavigate();
  const cardsRef = useRef([]);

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

    const currentCards = cardsRef.current;
    currentCards.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => {
      currentCards.forEach((el) => {
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  // Find the highest-rated trip to feature
  const featuredTrip = trips.reduce((best, t) =>
    t.rating > best.rating ? t : best
  , trips[0]);

  // Separate featured from rest
  const otherTrips = trips.filter((t) => t.id !== featuredTrip.id);

  return (
    <div className="trips-page">
      {/* ==================== Hero Header ==================== */}
      <header className="trips-header">
        <div className="trips-header-accent" />
        <span className="trips-header-tag">Curated Experiences</span>
        <h1 className="trips-header-title">
          Discover Your Next{" "}
          <span className="trips-header-title-highlight">Adventure</span>
        </h1>
        <p className="trips-header-subtitle">
          Handpicked destinations across the globe — find your perfect escape,
          from serene beaches to thrilling mountain peaks
        </p>
        <div className="trips-header-stats">
          <div className="trips-stat">
            <span className="trips-stat-number">{trips.length}</span>
            <span className="trips-stat-label">Destinations</span>
          </div>
          <div className="trips-stat">
            <span className="trips-stat-number">
              {new Set(trips.map((t) => t.destination.split(", ")[1])).size}
            </span>
            <span className="trips-stat-label">Countries</span>
          </div>
          <div className="trips-stat">
            <span className="trips-stat-number">
              {(trips.reduce((a, t) => a + t.rating, 0) / trips.length).toFixed(1)}
            </span>
            <span className="trips-stat-label">Avg Rating</span>
          </div>
        </div>
      </header>

      {/* ==================== Trips Grid ==================== */}
      <div className="trips-gallery">
        {/* Featured Card (highest rated) */}
        <div
          className="trip-gallery-card featured-card trip-fade-item"
          ref={(el) => (cardsRef.current[0] = el)}
          onClick={() => navigate(`/trip/${featuredTrip.id}`)}
        >
          {/* Image */}
          <div className="trip-gallery-img-wrap">
            <img
              src={featuredTrip.image}
              className="trip-gallery-img"
              alt={featuredTrip.name}
            />
            <div className="trip-gallery-img-fade" />
            <span className="trip-gallery-price">
              ₹{featuredTrip.price.toLocaleString()}
            </span>
            <span className="trip-gallery-difficulty">
              {featuredTrip.difficulty}
            </span>
          </div>

          {/* Body */}
          <div className="trip-gallery-body">
            <span className="trip-featured-badge">⭐ Top Rated</span>
            <p className="trip-gallery-destination">
              {featuredTrip.destination}
            </p>
            <h3 className="trip-gallery-name">{featuredTrip.name}</h3>
            <p className="trip-gallery-overview">{featuredTrip.overview}</p>

            <div className="trip-gallery-meta">
              <span className="trip-gallery-rating">
                ⭐{" "}
                <span className="trip-gallery-rating-score">
                  {featuredTrip.rating}
                </span>
              </span>
              <span className="trip-gallery-duration">
                {featuredTrip.duration}
              </span>
            </div>

            <button
              className="trip-gallery-btn"
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/trip/${featuredTrip.id}`);
              }}
            >
              View Details{" "}
              <span className="trip-gallery-btn-arrow">→</span>
            </button>
          </div>
        </div>

        {/* Remaining Cards */}
        {otherTrips.map((t, index) => (
          <div
            className="trip-gallery-card trip-fade-item"
            key={t.id}
            ref={(el) => (cardsRef.current[index + 1] = el)}
            onClick={() => navigate(`/trip/${t.id}`)}
          >
            {/* Image */}
            <div className="trip-gallery-img-wrap">
              <img
                src={t.image}
                className="trip-gallery-img"
                alt={t.name}
              />
              <div className="trip-gallery-img-fade" />
              <span className="trip-gallery-price">
                ₹{t.price.toLocaleString()}
              </span>
              <span className="trip-gallery-difficulty">{t.difficulty}</span>
            </div>

            {/* Body */}
            <div className="trip-gallery-body">
              <span className="trip-featured-badge" />
              <p className="trip-gallery-destination">{t.destination}</p>
              <h3 className="trip-gallery-name">{t.name}</h3>
              <p className="trip-gallery-overview">{t.overview}</p>

              <div className="trip-gallery-meta">
                <span className="trip-gallery-rating">
                  ⭐{" "}
                  <span className="trip-gallery-rating-score">
                    {t.rating}
                  </span>
                </span>
                <span className="trip-gallery-duration">{t.duration}</span>
              </div>

              <button
                className="trip-gallery-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/trip/${t.id}`);
                }}
              >
                View Details{" "}
                <span className="trip-gallery-btn-arrow">→</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Trips;