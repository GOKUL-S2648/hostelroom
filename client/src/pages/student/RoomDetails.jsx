
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import {
  Building2,
  ArrowLeft,
  MapPin,
  BedDouble,
  Wifi,
  CheckCircle,
  LogOut
} from "lucide-react";

function RoomDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const config = {
    headers: {
      Authorization: `Bearer ${token}`
    }
  };

  const fetchRoom = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        `https://smart-hostel-backend-4izg.onrender.com/api/rooms/${id}`,
        config
      );

      setRoom(response.data.room || response.data);

    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load room details."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRoom();
  }, [id]);

  const handleBooking = async () => {
    try {
      setBookingLoading(true);
      setError("");
      setMessage("");

      await axios.post(
        "https://smart-hostel-backend-4izg.onrender.com/api/bookings",
        { roomId: id },
        config
      );

      setMessage("Your booking request has been submitted successfully.");

    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to submit booking request."
      );
    } finally {
      setBookingLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (loading) {
    return <div style={{ padding: "40px" }}>Loading room details...</div>;
  }

  if (!room) {
    return (
      <div style={{ padding: "40px" }}>
        <h2>Room not found</h2>
        <button onClick={() => navigate("/student/rooms")}>
          Back to Rooms
        </button>
        {error && <p>{error}</p>}
      </div>
    );
  }

  const availableBeds = Math.max(
    0,
    Number(room.capacity || 0) - Number(room.occupied || 0)
  );

  const available =
    room.status === "AVAILABLE" && availableBeds > 0;

  return (
    <div className="student-layout">
      <aside className="student-sidebar">
        <div className="sidebar-brand">
          <Building2 size={25} />
          <h2>Smart Hostel</h2>
        </div>

        <nav>
          <button
            className="sidebar-link"
            onClick={() => navigate("/student")}
          >
            Dashboard
          </button>

          <button
            className="sidebar-link active"
            onClick={() => navigate("/student/rooms")}
          >
            <BedDouble size={18} />
            Available Rooms
          </button>

          <button
            className="sidebar-link"
            onClick={() => navigate("/student/bookings")}
          >
            My Bookings
          </button>

          <button
            className="sidebar-link"
            onClick={() => navigate("/student/profile")}
          >
            My Profile
          </button>
        </nav>

        <button className="sidebar-link logout-button" onClick={handleLogout}>
          <LogOut size={18} />
          Logout
        </button>
      </aside>

      <main className="rooms-main">
        <button
          className="booking-refresh-button"
          onClick={() => navigate("/student/rooms")}
        >
          <ArrowLeft size={16} />
          Back to Rooms
        </button>

        <div style={{ marginTop: "25px" }}>
          <span className="rooms-eyebrow">STUDENT PORTAL</span>
          <h1>Room Details</h1>
          <p>Review the room information before submitting your request.</p>
        </div>

        <div
          className="room-card"
          style={{ maxWidth: "750px", marginTop: "25px" }}
        >
          <div className="room-card-header">
            <BedDouble size={30} color="#0d9488" />

            <span
              className={`room-status ${
                available ? "available" : "unavailable"
              }`}
            >
              {available ? "AVAILABLE" : "NOT AVAILABLE"}
            </span>
          </div>

          <h2>Room {room.roomNumber}</h2>

          <p className="room-location">
            <MapPin size={15} />
            Block {room.block || "N/A"} · Floor {room.floor ?? "N/A"}
          </p>

          <div className="room-details-grid">
            <div>
              <small>Room Type</small>
              <strong>{room.roomType}</strong>
            </div>

            <div>
              <small>Total Capacity</small>
              <strong>{room.capacity} Beds</strong>
            </div>

            <div>
              <small>Occupied Beds</small>
              <strong>{room.occupied || 0}</strong>
            </div>

            <div>
              <small>Available Beds</small>
              <strong>{availableBeds}</strong>
            </div>
          </div>

          <div className="room-price">
            <small>MONTHLY FEE</small>
            <p>
              ₹ {Number(room.price || 0).toLocaleString("en-IN")}
              <span> / month</span>
            </p>
          </div>

          <h3>Room Facilities</h3>

          <div className="room-facilities">
            <Wifi size={16} />
            {Array.isArray(room.facilities) && room.facilities.length
              ? room.facilities.join(" · ")
              : "Standard Hostel Facilities"}
          </div>

          {error && (
            <div className="booking-error-message">{error}</div>
          )}

          {message && (
            <div className="booking-success-message">
              <CheckCircle size={17} />
              {message}
            </div>
          )}

          <button
            className="room-view-button"
            disabled={!available || bookingLoading || !!message}
            onClick={handleBooking}
            style={{ marginTop: "25px" }}
          >
            {bookingLoading
              ? "Submitting Request..."
              : message
              ? "Request Submitted"
              : available
              ? "Request Room Booking"
              : "Room Not Available"}
          </button>
        </div>

        <footer className="admin-footer">
          © 2026 Smart Hostel Room Allocation Portal
        </footer>
      </main>
    </div>
  );
}

export default RoomDetails;
