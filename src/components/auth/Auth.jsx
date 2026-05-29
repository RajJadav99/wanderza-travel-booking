import { useState } from "react";
import { auth, googleProvider } from "../../firebase/config";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { useToast } from "../context/ToastContext";
import "./Auth.css";

const Auth = () => {
  const [authData, setAuthData] = useState({
    email: "",
    password: "",
  });

  const [isSignup, setIsSignup] = useState(false);
  const [error, setError] = useState(null);

  const navigate = useNavigate();
  const { showToast } = useToast();

  const handleAuthData = (field, e) => {
    setAuthData((prev) => ({
      ...prev,
      [field]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    try {
      if (isSignup) {
        const result = await createUserWithEmailAndPassword(
          auth,
          authData.email,
          authData.password
        );
        if (result) {
          showToast("Account created! Welcome aboard 🌍", "signup");
          navigate("/trips");
        }
      } else {
        const result = await signInWithEmailAndPassword(
          auth,
          authData.email,
          authData.password
        );
        if (result) {
          showToast("Welcome back! Ready to explore?", "login");
          navigate("/trips");
        }
      }
    } catch (error) {
      setError(error.message);
    }
  };

  const handleGoogleLogin = async () => {
    setError(null);

    try {
      const result = await signInWithPopup(auth, googleProvider);
      if (!result) {
        throw new Error("Failed to login with Google");
      }
      showToast("Signed in with Google successfully!", "login");
      navigate("/trips");
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div className="auth-page">
      {/* ── Ambient floating light orbs ── */}
      <div className="auth-orb auth-orb--1" />
      <div className="auth-orb auth-orb--2" />
      <div className="auth-orb auth-orb--3" />

      <div className="auth-container">
        {/* ── Animated edge glow ── */}
        <div className="auth-edge-glow auth-edge-glow--top" />
        <div className="auth-edge-glow auth-edge-glow--bottom" />

        {/* ── Left — Visual Panel ── */}
        <div className="auth-visual">
          <img
            src="https://images.pexels.com/photos/1271619/pexels-photo-1271619.jpeg"
            alt="Travel"
            className="auth-visual-img"
          />
          <div className="auth-visual-overlay" />

          {/* Light beam accent */}
          <div className="auth-visual-beam" />

          <div className="auth-visual-content">
            <h2 className="auth-visual-brand">WanderZa</h2>
            <p className="auth-visual-tagline">
              Your journey starts here
            </p>
            <p className="auth-visual-desc">
              Join thousands of travelers discovering breathtaking destinations
              around the world.
            </p>

            <div className="auth-visual-badges">
              <div className="auth-visual-badge">
                <span className="auth-visual-badge-icon">🌍</span>
                16+ Trips
              </div>
              <div className="auth-visual-badge">
                <span className="auth-visual-badge-icon">⭐</span>
                4.8 Rating
              </div>
              <div className="auth-visual-badge">
                <span className="auth-visual-badge-icon">🔒</span>
                Secure
              </div>
            </div>
          </div>
        </div>

        {/* ── Right — Form Panel ── */}
        <div className="auth-form-side">
          {/* Subtle inner glow */}
          <div className="auth-form-inner-glow" />

          {/* Header */}
          <div className="auth-form-header">
            <p className="auth-form-welcome">
              <span className="auth-form-welcome-line" />
              {isSignup ? "Get Started" : "Welcome Back"}
            </p>
            <h1 className="auth-form-title">
              {isSignup ? "Create Account" : "Sign In"}
            </h1>
            <p className="auth-form-subtitle">
              {isSignup
                ? "Start your adventure with WanderZa"
                : "Continue your travel journey"}
            </p>
          </div>

          {/* Error message */}
          {error && (
            <div className="auth-error">
              <span className="auth-error-icon">⚠️</span>
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <div className="auth-field">
              <label className="auth-field-label">Email Address</label>
              <div className="auth-field-input-wrap">
                <span className="auth-field-icon">✉️</span>
                <input
                  type="email"
                  className="auth-field-input"
                  placeholder="you@example.com"
                  required
                  value={authData.email}
                  onChange={(e) => handleAuthData("email", e)}
                />
              </div>
            </div>

            <div className="auth-field">
              <label className="auth-field-label">Password</label>
              <div className="auth-field-input-wrap">
                <span className="auth-field-icon">🔑</span>
                <input
                  type="password"
                  className="auth-field-input"
                  placeholder="••••••••"
                  required
                  value={authData.password}
                  onChange={(e) => handleAuthData("password", e)}
                />
              </div>
            </div>

            <button type="submit" className="auth-submit-btn">
              <span>{isSignup ? "Create Account" : "Sign In"}</span>
              <span className="auth-submit-arrow">→</span>
            </button>
          </form>

          {/* Divider */}
          <div className="auth-divider">
            <span className="auth-divider-line" />
            <span className="auth-divider-text">or</span>
            <span className="auth-divider-line" />
          </div>

          {/* Google */}
          <button className="auth-google-btn" onClick={handleGoogleLogin}>
            <span className="auth-google-icon">
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
            </span>
            Continue with Google
          </button>

          {/* Toggle */}
          <div className="auth-toggle">
            {isSignup ? "Already have an account?" : "Don't have an account?"}
            <span
              className="auth-toggle-link"
              onClick={() => {
                setIsSignup(!isSignup);
                setError(null);
              }}
            >
              {isSignup ? "Sign In" : "Sign Up"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
