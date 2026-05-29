import { useEffect, useRef } from 'react';
import Carousel from 'react-bootstrap/Carousel';
import { useNavigate } from 'react-router-dom';
import { trips } from '../../data/tripsData';
import travelVideo from '../../assets/travel-video.mp4';
import image1 from '../../assets/image1.jpeg';
import image2 from '../../assets/bali.jpg';
import image3 from '../../assets/bridge.webp';
import image4 from '../../assets/image4.jpeg';
import './Home.css';

const popularTrips = trips.slice(0, 3);

const features = [
  {
    icon: '🗺️',
    title: 'Curated Trips',
    desc: 'Hand-picked destinations by expert travelers for unforgettable experiences.',
  },
  {
    icon: '💰',
    title: 'Best Prices',
    desc: 'Premium journeys at competitive prices. No hidden costs, ever.',
  },
  {
    icon: '🛡️',
    title: '24/7 Support',
    desc: 'Dedicated support team available round the clock for your peace of mind.',
  },
  {
    icon: '🔒',
    title: 'Secure Booking',
    desc: 'Your data and payments are always safe with encrypted transactions.',
  },
];

const stats = [
  { number: '500+', label: 'Curated Trips' },
  { number: '50K+', label: 'Happy Travelers' },
  { number: '120+', label: 'Destinations' },
  { number: '4.9★', label: 'Average Rating' },
];

const Home = () => {
  const navigate = useNavigate();
  const sectionsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.12 }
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

  return (
    <div className="home-page">
      {/* Ambient Background Orbs */}
      <div className="ambient-orb ambient-orb-1" />
      <div className="ambient-orb ambient-orb-2" />
      <div className="ambient-orb ambient-orb-3" />

      {/* ==================== HERO CAROUSEL ==================== */}
      <div className="home-hero">
        <Carousel fade interval={5000} pause={false}>
          {/* Travel Video */}
          <Carousel.Item>
            <video
              className="d-block w-100"
              src={travelVideo}
              autoPlay
              muted
              loop
            />
            <Carousel.Caption>
              <h3 className="hero-title">Explore the World</h3>
              <p className="hero-subtitle">Start your journey with us</p>
            </Carousel.Caption>
          </Carousel.Item>

          {/* Image 1 */}
          <Carousel.Item>
            <img
              className="d-block w-100"
              src={image1}
              alt="Travel destination 1"
            />
            <Carousel.Caption>
              <h3 className="hero-title">Beautiful Destinations</h3>
              <p className="hero-subtitle">Discover breathtaking places around the globe</p>
            </Carousel.Caption>
          </Carousel.Item>

          {/* Image 2 */}
          <Carousel.Item>
            <img
              className="d-block w-100"
              src={image2}
              alt="Travel destination 2"
            />
            <Carousel.Caption>
              <h3 className="hero-title">Nature's Beauty</h3>
              <p className="hero-subtitle">Experience the wonders of nature</p>
            </Carousel.Caption>
          </Carousel.Item>

          {/* Image 3 */}
          <Carousel.Item>
            <img
              className="d-block w-100"
              src={image3}
              alt="Travel destination 3"
            />
            <Carousel.Caption>
              <h3 className="hero-title">Adventure Awaits</h3>
              <p className="hero-subtitle">Pack your bags and explore</p>
            </Carousel.Caption>
          </Carousel.Item>

          {/* Image 4 */}
          <Carousel.Item>
            <img
              className="d-block w-100"
              src={image4}
              alt="Travel destination 4"
            />
            <Carousel.Caption>
              <h3 className="hero-title">Unforgettable Moments</h3>
              <p className="hero-subtitle">Create memories that last a lifetime</p>
            </Carousel.Caption>
          </Carousel.Item>
        </Carousel>

        {/* Scroll Indicator */}
        <div className="hero-scroll-indicator">
          <span className="scroll-text">Scroll to explore</span>
          <div className="scroll-line" />
        </div>
      </div>

      {/* ==================== STATS BAR ==================== */}
      <section
        className="stats-bar fade-section"
        ref={(el) => (sectionsRef.current[0] = el)}
      >
        {stats.map((stat, i) => (
          <div className="stat-item" key={i}>
            <span className="stat-number">{stat.number}</span>
            <span className="stat-label">{stat.label}</span>
          </div>
        ))}
      </section>

      {/* ==================== WHY CHOOSE US ==================== */}
      <section
        className="why-section fade-section"
        ref={(el) => (sectionsRef.current[1] = el)}
      >
        <div className="section-glow" />
        <div className="section-accent-line" />
        <h2 className="section-title">Why Choose WanderZa</h2>
        <p className="section-subtitle">
          We make travel effortless, affordable, and extraordinary
        </p>
        <div className="features-grid">
          {features.map((f, i) => (
            <div className="feature-card" key={i} style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="feature-icon-wrapper">
                <span className="feature-icon">{f.icon}</span>
              </div>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ==================== POPULAR DESTINATIONS ==================== */}
      <section
        className="popular-section fade-section"
        ref={(el) => (sectionsRef.current[2] = el)}
      >
        <div className="section-accent-line" />
        <h2 className="section-title">Popular Destinations</h2>
        <p className="section-subtitle">
          Top-rated trips loved by our travelers
        </p>
        <div className="trips-grid">
          {popularTrips.map((trip) => (
            <div
              className="trip-card"
              key={trip.id}
              onClick={() => navigate(`/trip/${trip.id}`)}
            >
              <div className="trip-card-image-wrapper">
                <img
                  className="trip-card-image"
                  src={trip.image}
                  alt={trip.name}
                />
                <div className="trip-card-image-overlay" />
                <span className="trip-card-price">
                  ₹{trip.price.toLocaleString()}
                </span>
              </div>
              <div className="trip-card-body">
                <p className="trip-card-destination">{trip.destination}</p>
                <h3 className="trip-card-name">{trip.name}</h3>
                <div className="trip-card-meta">
                  <span className="trip-card-rating">
                    ⭐ {trip.rating}
                  </span>
                  <span className="trip-card-duration">{trip.duration}</span>
                </div>
                <button
                  className="trip-card-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/trip/${trip.id}`);
                  }}
                >
                  View Details
                  <span className="btn-arrow">→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="browse-all-wrapper">
          <button className="browse-all-btn" onClick={() => navigate('/trips')}>
            Explore All Destinations
            <span className="btn-arrow">→</span>
          </button>
        </div>
      </section>

      {/* ==================== CTA SECTION ==================== */}
      <section
        className="cta-section fade-section"
        ref={(el) => (sectionsRef.current[3] = el)}
      >
        <div className="cta-content">
          <h2 className="cta-title">Ready for Your Next Adventure?</h2>
          <p className="cta-subtitle">
            Browse our collection of handpicked destinations and start planning today
          </p>
          <button className="cta-btn" onClick={() => navigate('/trips')}>
            <span>Browse All Trips</span>
          </button>
        </div>
      </section>

      {/* ==================== FOOTER ==================== */}
      <footer className="home-footer">
        <div className="footer-glow" />
        <div className="footer-content">
          <div className="footer-brand-col">
            <div className="footer-brand">
              <span className="footer-brand-icon">✦</span> WanderZa
            </div>
            <p className="footer-desc">
              Your trusted companion for unforgettable travel experiences around the world.
              Discover, book, and explore with confidence.
            </p>
            <div className="footer-social">
              <a href="#" className="social-link" aria-label="Twitter">𝕏</a>
              <a href="#" className="social-link" aria-label="Instagram">◉</a>
              <a href="#" className="social-link" aria-label="YouTube">▶</a>
            </div>
          </div>
          <div>
            <h4 className="footer-col-title">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="/">Home</a></li>
              <li><a href="/trips">Trips</a></li>
              <li><a href="/about">About</a></li>
            </ul>
          </div>
          <div>
            <h4 className="footer-col-title">Top Destinations</h4>
            <ul className="footer-links">
              <li><a href="/trip/1">Paris, France</a></li>
              <li><a href="/trip/2">Bali, Indonesia</a></li>
              <li><a href="/trip/4">Zermatt, Switzerland</a></li>
              <li><a href="/trip/7">Santorini, Greece</a></li>
            </ul>
          </div>
          <div>
            <h4 className="footer-col-title">Stay Updated</h4>
            <p className="footer-newsletter-desc">
              Get the latest travel deals and inspiration delivered to your inbox.
            </p>
            <div className="footer-newsletter">
              <input
                type="email"
                placeholder="Enter your email"
                className="footer-newsletter-input"
              />
              <button className="footer-newsletter-btn">→</button>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="footer-copy">
            © 2026 <span className="accent">WanderZa</span>. All rights reserved. Crafted with ♥ for adventurers.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
