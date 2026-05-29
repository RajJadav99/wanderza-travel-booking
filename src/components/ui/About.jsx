import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { trips } from "../../data/tripsData";
import "./About.css";

const values = [
  {
    icon: "🗺️",
    title: "Curated Journeys",
    desc: "Every trip is handpicked and designed by experienced travelers who know the hidden gems.",
  },
  {
    icon: "💎",
    title: "Premium Quality",
    desc: "From luxury accommodations to expert guides — we never compromise on your experience.",
  },
  {
    icon: "🤝",
    title: "Personal Touch",
    desc: "We treat every traveler like family. Your trips are customized to match your unique style.",
  },
  {
    icon: "💰",
    title: "Transparent Pricing",
    desc: "No hidden fees, no surprises. What you see is exactly what you pay — always.",
  },
  {
    icon: "🛡️",
    title: "Safe & Secure",
    desc: "Your safety is our priority. Encrypted bookings, verified partners, and 24/7 support.",
  },
  {
    icon: "🌱",
    title: "Sustainable Travel",
    desc: "We believe in responsible tourism that respects local cultures and preserves natural beauty.",
  },
];

const team = [
  { name: "Arjun Mehta", role: "Founder & CEO", avatar: "👨‍✈️" },
  { name: "Priya Sharma", role: "Head of Experiences", avatar: "👩‍💼" },
  { name: "Ravi Patel", role: "Lead Designer", avatar: "👨‍🎨" },
  { name: "Ananya Roy", role: "Travel Expert", avatar: "🧭" },
];

const About = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const totalCountries = new Set(
    trips.map((t) => t.destination.split(", ")[1])
  ).size;
  const avgRating = (
    trips.reduce((a, t) => a + t.rating, 0) / trips.length
  ).toFixed(1);

  return (
    <div className="about-page">

      {/* ══════════════════ HERO ══════════════════ */}
      <section className="about-hero">
        <div className="about-hero-content">
          <div className="about-hero-tag">
            <span className="about-hero-tag-line" />
            About Us
            <span className="about-hero-tag-line" />
          </div>
          <h1 className="about-hero-title">
            We Make Travel{" "}
            <span className="about-hero-title-accent">Unforgettable</span>
          </h1>
          <p className="about-hero-subtitle">
            WanderZa was born from a simple belief — that travel should be
            effortless, inspiring, and accessible to everyone. We curate
            extraordinary experiences across the globe.
          </p>
        </div>
      </section>

      {/* ── Divider ── */}
      <div className="about-divider" />

      {/* ══════════════════ STATS ══════════════════ */}
      <div className="about-stats">
        <div className="about-stat">
          <span className="about-stat-number">{trips.length}+</span>
          <span className="about-stat-label">Curated Trips</span>
        </div>
        <div className="about-stat">
          <span className="about-stat-number">{totalCountries}</span>
          <span className="about-stat-label">Countries</span>
        </div>
        <div className="about-stat">
          <span className="about-stat-number">{avgRating}</span>
          <span className="about-stat-label">Avg Rating</span>
        </div>
        <div className="about-stat">
          <span className="about-stat-number">24/7</span>
          <span className="about-stat-label">Support</span>
        </div>
      </div>

      {/* ── Divider ── */}
      <div className="about-divider" />

      {/* ══════════════════ OUR STORY ══════════════════ */}
      <section className="about-story">
        <div className="about-story-img-wrap">
          <img
            src="https://images.pexels.com/photos/3278215/pexels-photo-3278215.jpeg"
            alt="Team exploring"
            className="about-story-img"
            loading="lazy"
          />
        </div>

        <div className="about-story-text">
          <div className="about-story-label">
            <span className="about-story-label-line" />
            Our Story
          </div>
          <h2 className="about-story-title">
            From Wanderers to World Builders
          </h2>
          <p className="about-story-para">
            WanderZa started in 2024 when a group of passionate travelers
            realized that planning the perfect trip shouldn't be stressful.
            We set out to build a platform where every journey is
            thoughtfully crafted and effortlessly booked.
          </p>
          <p className="about-story-para">
            Today, we offer {trips.length}+ handpicked experiences across{" "}
            {totalCountries} countries — from the snowy peaks of Switzerland
            to the vibrant streets of Tokyo. Every trip is personally vetted
            by our team of travel experts who have explored each destination
            themselves.
          </p>
          <p className="about-story-para">
            We don't just sell trips. We craft stories, build memories, and
            turn dreams into real adventures.
          </p>
        </div>
      </section>

      {/* ── Divider ── */}
      <div className="about-divider" />

      {/* ══════════════════ VALUES ══════════════════ */}
      <section className="about-values">
        <div className="about-values-header">
          <div className="about-values-tag">
            <span className="about-values-tag-line" />
            Our Values
            <span className="about-values-tag-line" />
          </div>
          <h2 className="about-values-title">What Sets Us Apart</h2>
          <p className="about-values-subtitle">
            The principles that guide every trip we create
          </p>
        </div>

        <div className="about-values-grid">
          {values.map((v, i) => (
            <div className="about-value-card" key={i}>
              <div className="about-value-icon">{v.icon}</div>
              <h3 className="about-value-title">{v.title}</h3>
              <p className="about-value-desc">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Divider ── */}
      <div className="about-divider" />

      {/* ══════════════════ TEAM ══════════════════ */}
      <section className="about-team">
        <div className="about-team-header">
          <div className="about-team-tag">
            <span className="about-team-tag-line" />
            The Team
            <span className="about-team-tag-line" />
          </div>
          <h2 className="about-team-title">Meet the Explorers</h2>
          <p className="about-team-subtitle">
            The passionate people behind your perfect journeys
          </p>
        </div>

        <div className="about-team-grid">
          {team.map((member, i) => (
            <div className="about-member" key={i}>
              <div className="about-member-avatar">{member.avatar}</div>
              <h3 className="about-member-name">{member.name}</h3>
              <p className="about-member-role">{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════ CTA ══════════════════ */}
      <section className="about-cta">
        <div className="about-cta-content">
          <h2 className="about-cta-title">Ready to Start Exploring?</h2>
          <p className="about-cta-text">
            Browse our collection of handpicked destinations and book your
            next adventure with WanderZa today.
          </p>
          <button
            className="about-cta-btn"
            onClick={() => navigate("/trips")}
          >
            🌍 Explore All Trips →
          </button>
        </div>
      </section>
    </div>
  );
};

export default About;
