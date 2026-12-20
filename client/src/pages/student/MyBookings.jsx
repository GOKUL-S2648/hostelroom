
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Home,
  BedDouble,
  ClipboardList,
  User,
  LogOut,
  Building2,
  RefreshCw,
  MapPin
} from "lucide-react";

function MyBookings() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      const response = await axios.get(
        "https://smart-hostel-backend-4izg.onrender.com/api/bookings/my",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setBookings(response.data.bookings || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load bookings."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="student-layout">

      {/* Student Sidebar */}
      <aside className="student-sidebar">
        <div className="sidebar-brand">
          <Building2 size={28} />
          <h2>Smart Hostel</h2>
        </div>

        <p className="sidebar-caption">MAIN MENU</p>

        <nav>
          <button
            className="sidebar-link"
            onClick={() => navigate("/student")}
          >
            <Home size={19} />
            Dashboard
          </button>

          <button
            className="sidebar-link"
            onClick={() => navigate("/student/rooms")}
          >
            <BedDouble size={19} />
            Available Rooms
          </button>

          <button className="sidebar-link active">
            <ClipboardList size={19} />
            My Bookings
          </button>

          <button
            className="sidebar-link"
            onClick={() => navigate("/student/profile")}
          >
            <User size={19} />
            My Profile
          </button>
        </nav>

        <button className="logout-button" onClick={handleLogout}>
          <LogOut size={19} />
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="student-main">

        <header className="student-header">
          <div>
            <p className="student-page-label">STUDENT PORTAL</p>
            <h1>My Bookings</h1>
            <p>View and track your hostel booking requests.</p>
          </div>

          <div className="student-avatar">
            {user.name?.charAt(0)?.toUpperCase() || "S"}
          </div>
        </header>

        <section className="student-room-section">

          <div className="student-section-header">
            <div>
              <span className="section-eyebrow">ACCOMMODATION</span>
              <h2>My Booking Requests</h2>
              <p>Check the status of your submitted room requests.</p>
            </div>

            <button
              className="student-refresh"
              onClick={fetchBookings}
              disabled={loading}
            >
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>

          <div className="room-summary-line">
            <div>
              <ClipboardList size={21} />
              <strong>{bookings.length}</strong>
              <span>
                {bookings.length === 1
                  ? "booking request"
                  : "booking requests"}
              </span>
            </div>
          </div>

          {loading && (
            <p className="student-room-message">
              Loading your bookings...
            </p>
          )}

          {error && (
            <p className="student-room-error">{error}</p>
          )}

          {!loading && !error && bookings.length === 0 && (
            <div className="student-empty-state">
              <ClipboardList size={40} />
              <h3>No bookings found</h3>
              <p>You have not submitted any room booking requests.</p>

              <button
                className="student-view-all"
                onClick={() => navigate("/student/rooms")}
              >
                Explore Available Rooms
              </button>
            </div>
          )}

          {!loading && !error && bookings.length > 0 && (
            <div className="bookings-list">
              {bookings.map((booking) => (
                <article className="booking-card" key={booking._id}>

                  <div className="booking-card-top">
                    <div className="booking-room-icon">
                      <BedDouble size={25} />
                    </div>

                    <span
                      className={`booking-status ${booking.status?.toLowerCase()}`}
                    >
                      {booking.status}
                    </span>
                  </div>

                  <h2>
                    Room {booking.room?.roomNumber || "Not available"}
                  </h2>

                  <p className="booking-location">
                    <MapPin size={14} />
                    Block {booking.room?.block || "-"} · Floor{" "}
                    {booking.room?.floor ?? "-"}
                  </p>

                  <div className="booking-info">
                    <p>
                      Room Type:
                      <strong>{booking.room?.roomType || "-"}</strong>
                    </p>

                    <p>
                      Monthly Fee:
                      <strong>
                        ₹{(booking.room?.price || 0).toLocaleString("en-IN")}
                      </strong>
                    </p>

                    <p>
                      Booking Date:
                      <strong>
                        {booking.requestDate
                          ? new Date(booking.requestDate).toLocaleDateString("en-IN")
                          : "-"}
                      </strong>
                    </p>

                    <p>
                      Booking ID:
                      <strong>{booking._id}</strong>
                    </p>
                  </div>

                  {booking.remarks && (
                    <div className="booking-remarks">
                      Admin Remarks: {booking.remarks}
                    </div>
                  )}

                </article>
              ))}
            </div>
          )}

        </section>

        <footer className="student-footer">
          © 2026 Smart Hostel Room Allocation Portal
        </footer>

      </main>
    </div>
  );
}

export default MyBookings;
