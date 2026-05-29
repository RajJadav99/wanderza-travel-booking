import { useContext, useState, useEffect } from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { NavLink, useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../../firebase/config';
import { authContext } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import './Navbar.css';

const NavigationBar = () => {
  const { user } = useContext(authContext);
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    showToast("You've been logged out. See you soon!", "logout");
    navigate('/');
  };

  return (
    <>
      <Navbar
        expand="lg"
        className={`wanderza-navbar ${scrolled ? 'scrolled' : ''}`}
        variant="dark"
      >
        <Container>
          <Navbar.Brand as={NavLink} to="/" className="wanderza-brand">
            <span className="brand-icon">✦</span>
            <span className="brand-text">
              <span className="brand-word-primary">Wander</span>
              <span className="brand-dot">·</span>
              <span className="brand-word-accent">Za</span>
            </span>
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" className="wanderza-toggler" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto align-items-lg-center">
              <Nav.Link as={NavLink} to="/" className="wanderza-nav-link" end>
                Home
              </Nav.Link>
              <Nav.Link as={NavLink} to="trips" className="wanderza-nav-link">
                Trips
              </Nav.Link>

              {user && (
                <Nav.Link as={NavLink} to="/my-bookings" className="wanderza-nav-link">
                  My Bookings
                </Nav.Link>
              )}

              <Nav.Link as={NavLink} to="about" className="wanderza-nav-link">
                About
              </Nav.Link>

              <div className="nav-auth-divider" />

              {user ? (
                <button className="wanderza-auth-btn wanderza-logout-btn" onClick={handleLogout}>
                  <span className="auth-btn-text">Logout</span>
                  <span className="auth-btn-icon">→</span>
                </button>
              ) : (
                <NavLink to="auth" className="wanderza-auth-btn wanderza-login-btn">
                  <span className="auth-btn-text">Log In</span>
                  <span className="auth-btn-glow" />
                </NavLink>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <div className="navbar-spacer" />
    </>
  );
};

export default NavigationBar;
