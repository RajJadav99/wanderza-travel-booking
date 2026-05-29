import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../../firebase/config";
import { authContext } from "../context/AuthContext";
import { trips } from "../../data/tripsData";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import styles from "./MyBookings.module.css";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(authContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    const fetchBookings = async () => {
      try {
        const bookingsQuery = query(
          collection(db, "bookings"),
          where("userId", "==", user.uid)
        );

        const snapshot = await getDocs(bookingsQuery);

        const results = snapshot.docs.map((doc) => {
          const data = doc.data();
          // Cross-reference with tripsData for images
          const matchedTrip = trips.find((t) => String(t.id) === String(data.tripId));
          return {
            id: doc.id,
            ...data,
            tripImage: matchedTrip?.image || null,
            tripDestination: matchedTrip?.destination || "Unknown Destination",
          };
        });

        // Sort by createdAt descending (newest first) in JS
        results.sort((a, b) => {
          const timeA = a.createdAt?.toMillis?.() || 0;
          const timeB = b.createdAt?.toMillis?.() || 0;
          return timeB - timeA;
        });

        setBookings(results);
      } catch (err) {
        console.error("Error fetching bookings:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [user]);

  // Format the Firestore Timestamp to a readable date
  const formatDate = (timestamp) => {
    if (!timestamp?.toDate) return "N/A";
    return timestamp.toDate().toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // Calculate total amount spent across all bookings
  const totalSpent = bookings.reduce((sum, b) => sum + (Number(b.grandTotal) || 0), 0);

  return (
    <>
      {/* ── HERO SECTION ── */}
      <section className={styles.heroSection}>
        <Container>
          <h1 className={styles.pageTitle}>My Bookings</h1>
          <p className={styles.pageSubtitle}>
            Track, manage, and relive every journey you've booked
          </p>

          {!loading && bookings.length > 0 && (
            <div className={styles.statsBar}>
              <div className={styles.statItem}>
                <span className={styles.statValue}>{bookings.length}</span>
                <span className={styles.statLabel}>
                  {bookings.length === 1 ? "Trip Booked" : "Trips Booked"}
                </span>
              </div>
              <div className={styles.statItem}>
                <span className={styles.statValue}>
                  ₹{totalSpent.toLocaleString("en-IN")}
                </span>
                <span className={styles.statLabel}>Total Invested</span>
              </div>
            </div>
          )}
        </Container>
      </section>

      {/* ── MAIN CONTENT ── */}
      <section className={styles.mainContent}>
        <Container>
          {/* Loading State */}
          {loading && (
            <div className={styles.loadingWrap}>
              <div className={styles.spinner}></div>
              <p className={styles.loadingText}>Fetching your bookings…</p>
            </div>
          )}

          {/* Empty State */}
          {!loading && bookings.length === 0 && (
            <Row>
              <Col lg={7} className="mx-auto">
                <Card className={styles.emptyCard}>
                  <Card.Body className={styles.emptyBody}>
                    <div className={styles.emptyIcon}>✈️</div>
                    <h2 className={styles.emptyTitle}>No Bookings Yet</h2>
                    <p className={styles.emptyText}>
                      Your adventure journal is still empty. Discover breathtaking
                      destinations and book your first trip today!
                    </p>
                    <Button
                      className={styles.exploreBtn}
                      onClick={() => navigate("/trips")}
                    >
                      🌍 Explore Trips
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          )}

          {/* Bookings Grid */}
          {!loading && bookings.length > 0 && (
            <>
              <div className={styles.sectionHeader}>
                <h2 className={styles.bookingsCount}>
                  Your Journeys{" "}
                  <span className={styles.countBadge}>{bookings.length}</span>
                </h2>
              </div>

              <Row className="g-4">
                {bookings.map((booking) => (
                  <Col key={booking.id} md={6} lg={4}>
                    <Card className={styles.bookingCard}>
                      {/* Card Image */}
                      <div className={styles.cardImageWrap}>
                        {booking.tripImage ? (
                          <img
                            src={booking.tripImage}
                            alt={booking.tripName}
                            className={styles.cardImage}
                          />
                        ) : (
                          <div
                            className={styles.cardImage}
                            style={{
                              background:
                                "linear-gradient(135deg, #302b63, #24243e)",
                            }}
                          />
                        )}
                        <div className={styles.imageOverlay}></div>
                        <span className={styles.bookingBadge}>✓ Confirmed</span>
                      </div>

                      {/* Card Content */}
                      <div className={styles.cardContent}>
                        <h3 className={styles.tripName}>{booking.tripName}</h3>
                        <p className={styles.tripDestination}>
                          📍 {booking.tripDestination}
                        </p>

                        <div className={styles.detailGrid}>
                          <div className={styles.detailItem}>
                            <span className={styles.detailIcon}>💵</span>
                            <div>
                              <p className={styles.detailLabel}>Per Person</p>
                              <p className={styles.detailValue}>
                                ₹{Number(booking.tripPrice).toLocaleString("en-IN")}
                              </p>
                            </div>
                          </div>

                          <div className={styles.detailItem}>
                            <span className={styles.detailIcon}>📅</span>
                            <div>
                              <p className={styles.detailLabel}>Trip Date</p>
                              <p className={styles.detailValue}>
                                {booking.tripDate}
                              </p>
                            </div>
                          </div>

                          <div className={styles.detailItem}>
                            <span className={styles.detailIcon}>👥</span>
                            <div>
                              <p className={styles.detailLabel}>Persons</p>
                              <p className={styles.detailValue}>
                                {booking.totalPerson}
                              </p>
                            </div>
                          </div>

                          <div className={styles.detailItem}>
                            <span className={styles.detailIcon}>💰</span>
                            <div>
                              <p className={styles.detailLabel}>Grand Total</p>
                              <p className={styles.detailValueGrand}>
                                ₹{Number(booking.grandTotal).toLocaleString("en-IN")}
                              </p>
                            </div>
                          </div>
                        </div>

                        {booking.specialRequest && (
                          <div className={styles.specialRequest}>
                            <span className={styles.requestIcon}>📝</span>
                            <div>
                              <p className={styles.requestLabel}>Special Request</p>
                              <p className={styles.requestText}>
                                {booking.specialRequest}
                              </p>
                            </div>
                          </div>
                        )}

                        <div className={styles.cardFooter}>
                          <span className={styles.bookingDate}>
                            🕐 Booked: {formatDate(booking.createdAt)}
                          </span>
                          <Button
                            className={styles.contactBtn}
                            size="sm"
                          >
                            📞 Support
                          </Button>
                        </div>
                      </div>
                    </Card>
                  </Col>
                ))}
              </Row>
            </>
          )}
        </Container>
      </section>
    </>
  );
};

export default MyBookings;
