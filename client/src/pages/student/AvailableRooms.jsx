
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  Building2,
  Home,
  BedDouble,
  ClipboardList,
  User,
  LogOut,
  RefreshCw,
  MapPin,
  Wifi,
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  XCircle
} from "lucide-react";

function AvailableRooms() {
  const navigate = useNavigate();

  const [rooms, setRooms] = useState([]);
  const [selectedBlock, setSelectedBlock] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const token = localStorage.getItem("token");

  const blocks = ["A", "B", "C", "D"];

  const fetchRooms = async () => {
    try {
      setLoading(true);
      setError("");

      if (!token) {
        setError("Please log in to view available rooms.");
        return;
      }

      const response = await axios.get(
        "https://smart-hostel-backend-4izg.onrender.com/api/rooms",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setRooms(response.data.rooms || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load hostel rooms."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const getAvailableBeds = (room) =>
    Math.max(
      0,
      Number(room.capacity || 0) - Number(room.occupied || 0)
    );

  const isAvailable = (room) =>
    room.status === "AVAILABLE" &&
    getAvailableBeds(room) > 0;

  const getBlockRooms = (block) =>
    rooms.filter(
      (room) =>
        String(room.block || "").toUpperCase() === block
    );

  const handleViewRoom = (roomId) => {
    navigate(`/student/rooms/${roomId}`);
  };

  return (
    <div className="student-layout">
      <aside className="student-sidebar">
        <div className="sidebar-brand">
          <Building2 size={22} />
          <span>Smart Hostel</span>
        </div>

        <nav className="student-navigation">
          <button
            className="sidebar-link"
            onClick={() => navigate("/student")}
          >
            <Home size={17} />
            Dashboard
          </button>

          <button className="sidebar-link active">
            <BedDouble size={17} />
            Available Rooms
          </button>

          <button
            className="sidebar-link"
            onClick={() => navigate("/student/bookings")}
          >
            <ClipboardList size={17} />
            My Bookings
          </button>

          <button
            className="sidebar-link"
            onClick={() => navigate("/student/profile")}
          >
            <User size={17} />
            My Profile
          </button>
        </nav>

        <button
          className="sidebar-link logout-button"
          onClick={handleLogout}
        >
          <LogOut size={17} />
          Logout
        </button>
      </aside>

      <main className="rooms-main">
        <header className="rooms-topbar">
          <div>
            <span className="rooms-eyebrow">STUDENT PORTAL</span>
            <h1>Available Hostel Rooms</h1>
            <p>
              Welcome, {user.name || "Student"}. Explore your hostel accommodation.
            </p>
          </div>

          <div className="rooms-user-avatar">
            {(user.name || "S").charAt(0).toUpperCase()}
          </div>
        </header>

        <section className="rooms-intro">
          <div>
            <span className="rooms-eyebrow">
              HOSTEL ACCOMMODATION
            </span>
            <h2>Find a room that feels like home.</h2>
            <p>
              Select a hostel block to explore its rooms,
              availability and monthly fees.
            </p>
          </div>

          <Building2 className="rooms-intro-icon" size={58} />
        </section>

        <section className="rooms-list-section">
          <div className="rooms-section-header">
            <div>
              <h2>
                {selectedBlock
                  ? `Block ${selectedBlock} - Room Listings`
                  : "Select Your Hostel Block"}
              </h2>

              <p>
                {selectedBlock
                  ? "Explore all rooms in this block."
                  : "Choose one of the four hostel blocks."}
              </p>
            </div>

            <div style={{ display: "flex", gap: "10px" }}>
              {selectedBlock && (
                <button
                  className="rooms-refresh-button"
                  onClick={() => setSelectedBlock(null)}
                >
                  <ArrowLeft size={16} />
                  All Blocks
                </button>
              )}

              <button
                className="rooms-refresh-button"
                onClick={fetchRooms}
                disabled={loading}
              >
                <RefreshCw size={16} />
                Refresh
              </button>
            </div>
          </div>

          {error && (
            <div className="rooms-error">{error}</div>
          )}

          {loading ? (
            <div className="rooms-empty-state">
              Loading hostel rooms...
            </div>
          ) : rooms.length === 0 ? (
            <div className="rooms-empty-state">
              <BedDouble size={35} />
              <h3>No rooms found</h3>
              <p>Please check again later.</p>
            </div>
          ) : !selectedBlock ? (
            <div className="rooms-grid">
              {blocks.map((block) => {
                const blockRooms = getBlockRooms(block);

                const availableCount = blockRooms.filter(
                  isAvailable
                ).length;

                const fullCount = blockRooms.filter(
                  (room) => !isAvailable(room)
                ).length;

                const availableBeds = blockRooms.reduce(
                  (total, room) =>
                    total + getAvailableBeds(room),
                  0
                );

                return (
                  <article
                    className="room-card"
                    key={block}
                    style={{ cursor: "pointer" }}
                    onClick={() => setSelectedBlock(block)}
                  >
                    <div className="room-card-header">
                      <Building2 size={26} />

                      <span className="room-status available">
                        {blockRooms.length} ROOMS
                      </span>
                    </div>

                    <h3>Hostel Block {block}</h3>

                    <p className="room-location">
                      <MapPin size={14} />
                      Smart Hostel Accommodation
                    </p>

                    <div className="room-details-grid">
                      <div>
                        <small>Total Rooms</small>
                        <strong>{blockRooms.length}</strong>
                      </div>

                      <div>
                        <small>Available</small>
                        <strong>{availableCount}</strong>
                      </div>

                      <div>
                        <small>Full / Unavailable</small>
                        <strong>{fullCount}</strong>
                      </div>

                      <div>
                        <small>Available Beds</small>
                        <strong>{availableBeds}</strong>
                      </div>
                    </div>

                    <div className="room-facilities">
                      <BedDouble size={15} />
                      <span>
                        5 Single Rooms · 5 Double Rooms
                      </span>
                    </div>

                    <button
                      className="room-view-button"
                      onClick={(event) => {
                        event.stopPropagation();
                        setSelectedBlock(block);
                      }}
                    >
                      View Block Rooms
                      <ArrowRight size={16} />
                    </button>
                  </article>
                );
              })}
            </div>
          ) : (
            <>
              <div className="rooms-grid">
                {getBlockRooms(selectedBlock).map((room) => {
                  const availableBeds = getAvailableBeds(room);
                  const available = isAvailable(room);

                  return (
                    <article
                      className="room-card"
                      key={room._id}
                    >
                      <div className="room-card-header">
                        <BedDouble size={24} />

                        <span
                          className={`room-status ${
                            available
                              ? "available"
                              : "unavailable"
                          }`}
                        >
                          {room.status === "MAINTENANCE"
                            ? "MAINTENANCE"
                            : available
                            ? "AVAILABLE"
                            : "FULL"}
                        </span>
                      </div>

                      <h3>Room {room.roomNumber}</h3>

                      <p className="room-location">
                        <MapPin size={14} />
                        Block {room.block} · Floor {room.floor}
                      </p>

                      <div className="room-details-grid">
                        <div>
                          <small>Room Type</small>
                          <strong>{room.roomType}</strong>
                        </div>

                        <div>
                          <small>Capacity</small>
                          <strong>{room.capacity} Beds</strong>
                        </div>

                        <div>
                          <small>Occupied</small>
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

                      <div className="room-facilities">
                        <Wifi size={15} />
                        <span>
                          {Array.isArray(room.facilities) &&
                          room.facilities.length
                            ? room.facilities.join(" · ")
                            : "Standard Hostel Facilities"}
                        </span>
                      </div>

                      <button
                        className="room-view-button"
                        disabled={!available}
                        onClick={() => handleViewRoom(room._id)}
                      >
                        {available ? (
                          <>
                            View Room
                            <ArrowRight size={16} />
                          </>
                        ) : (
                          "Not Available"
                        )}
                      </button>
                    </article>
                  );
                })}
              </div>

              {getBlockRooms(selectedBlock).length === 0 && (
                <div className="rooms-empty-state">
                  No rooms registered in Block {selectedBlock}.
                </div>
              )}
            </>
          )}
        </section>

        <footer className="rooms-footer">
          © 2026 Smart Hostel Room Allocation Portal
        </footer>
      </main>
    </div>
  );
}

export default AvailableRooms;
