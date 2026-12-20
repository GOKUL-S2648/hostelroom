
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  LayoutDashboard,
  BedDouble,
  Users,
  ClipboardList,
  BarChart3,
  LogOut,
  RefreshCw,
  Building2,
  CalendarCheck,
  DoorOpen,
  Wifi,
  Wind,
  Armchair,
  ChevronRight,
  CheckCircle2,
  Clock3,
  XCircle,
  LifeBuoy
} from "lucide-react";

import "./AdminDashboard.css";

const roomImages = [
  "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=700",
  "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=700",
  "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=700",
  "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=700"
];

function AdminDashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [rooms, setRooms] = useState([]);
  const [students, setStudents] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login", { replace: true });
        return;
      }

      if (user.role !== "ADMIN") {
        navigate("/student", { replace: true });
        return;
      }

      const config = {
        headers: {
          Authorization: `Bearer ${token}`
        }
      };

      const [roomResponse, studentResponse, bookingResponse] =
        await Promise.all([
          axios.get("https://smart-hostel-backend-4izg.onrender.com/api/rooms", config),
          axios.get("https://smart-hostel-backend-4izg.onrender.com/api/students", config),
          axios.get("https://smart-hostel-backend-4izg.onrender.com/api/bookings", config)
        ]);

      setRooms(roomResponse.data.rooms || []);
      setStudents(studentResponse.data.students || []);
      setBookings(bookingResponse.data.bookings || []);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load dashboard information."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user.role !== "ADMIN") {
      navigate("/student", { replace: true });
      return;
    }

    fetchDashboardData();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  const totalCapacity = rooms.reduce(
    (sum, room) => sum + Number(room.capacity || 0),
    0
  );

  const occupiedBeds = rooms.reduce(
    (sum, room) => sum + Number(room.occupied || 0),
    0
  );

  const availableBeds = Math.max(
    0,
    totalCapacity - occupiedBeds
  );

  const occupancy = totalCapacity
    ? Math.round((occupiedBeds / totalCapacity) * 100)
    : 0;

  const availableRooms = rooms.filter(
    room =>
      room.status === "AVAILABLE" &&
      Number(room.occupied || 0) < Number(room.capacity || 0)
  );

  const statItems = [
    {
      title: "Total Rooms",
      value: rooms.length,
      icon: BedDouble,
      color: "blue"
    },
    {
      title: "Total Students",
      value: students.length,
      icon: Users,
      color: "green"
    },
    {
      title: "Total Bookings",
      value: bookings.length,
      icon: CalendarCheck,
      color: "orange"
    },
    {
      title: "Available Rooms",
      value: availableRooms.length,
      icon: DoorOpen,
      color: "purple"
    }
  ];

  const menuItems = [
    {
      title: "Dashboard",
      icon: LayoutDashboard,
      path: "/admin",
      active: true
    },
    {
      title: "Rooms",
      icon: BedDouble,
      path: "/admin/rooms"
    },
    {
      title: "Students",
      icon: Users,
      path: "/admin/students"
    },
    {
      title: "Bookings",
      icon: ClipboardList,
      path: "/admin/bookings"
    },
    {
      title: "Reports",
      icon: BarChart3,
      path: "/admin/reports"
    },
    {
      title: "Support Desk",
      icon: LifeBuoy,
      path: "/admin/support"
    }
  ];

  const recentBookings = [...bookings].slice(-5).reverse();

  const getStudentName = booking =>
    booking.student?.name ||
    booking.studentName ||
    "Student";

  const getRegisterNumber = booking =>
    booking.student?.registerNumber ||
    booking.registerNumber ||
    "Not available";

  const getStatusIcon = status => {
    if (status === "APPROVED") {
      return <CheckCircle2 size={14} />;
    }

    if (status === "REJECTED") {
      return <XCircle size={14} />;
    }

    return <Clock3 size={14} />;
  };

  if (user.role !== "ADMIN") return null;

  return (
    <div className="modern-admin">

      {/* SIDEBAR */}
      <aside className="modern-sidebar">

        <div className="modern-brand">
          <div className="brand-logo">
            <Building2 size={27} />
          </div>

          <div>
            <h2>Smart Hostel</h2>
            <span>Management Portal</span>
          </div>
        </div>

        <p className="sidebar-heading">MAIN MENU</p>

        <nav className="modern-nav">
          {menuItems.map(item => {
            const Icon = item.icon;

            return (
              <button
                key={item.title}
                className={`modern-nav-link ${
                  item.active ? "active" : ""
                }`}
                onClick={() => navigate(item.path)}
              >
                <Icon size={19} />
                <span>{item.title}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">

          <div className="sidebar-admin-info">
            <div className="sidebar-avatar">
              {(user.name || "A").charAt(0).toUpperCase()}
            </div>

            <div>
              <strong>{user.name || "Administrator"}</strong>
              <span>Administrator</span>
            </div>
          </div>

          <button
            className="modern-logout"
            onClick={handleLogout}
          >
            <LogOut size={19} />
            Logout
          </button>

        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="modern-main">

        {/* TOP HEADER */}
        <header className="modern-topbar">

          <div className="topbar-title">
            <span>HOSTEL MANAGEMENT</span>
            <h1>Dashboard Overview</h1>
          </div>

          <div className="topbar-right">

            <button
              className="modern-refresh"
              onClick={fetchDashboardData}
              disabled={loading}
            >
              <RefreshCw size={16} />
              Refresh
            </button>

            <div className="topbar-user">
              <div className="topbar-avatar">
                {(user.name || "A").charAt(0).toUpperCase()}
              </div>

              <div>
                <strong>{user.name || "Admin"}</strong>
                <span>Administrator</span>
              </div>
            </div>

          </div>
        </header>

        {error && (
          <div className="modern-error">
            {error}
          </div>
        )}

        {/* WELCOME BANNER */}
        <section className="modern-hero">

          <div className="hero-content">
            <span className="hero-label">
              SMART HOSTEL PORTAL
            </span>

            <h2>
              Welcome Back, {user.name || "Admin"}!
            </h2>

            <p>
              Manage hostel rooms, students and room allocations
              efficiently from one place.
            </p>

            <button
              className="hero-button"
              onClick={() => navigate("/admin/rooms")}
            >
              Explore Rooms
              <ChevronRight size={17} />
            </button>
          </div>

        </section>

        {/* STATISTICS */}
        <section className="modern-stats">

          {statItems.map(item => {
            const Icon = item.icon;

            return (
              <div
                className="modern-stat-card"
                key={item.title}
              >
                <div className={`stat-icon ${item.color}`}>
                  <Icon size={24} />
                </div>

                <div className="stat-information">
                  <h2>
                    {loading ? "—" : item.value}
                  </h2>

                  <p>{item.title}</p>
                </div>
              </div>
            );
          })}

        </section>

        {/* OCCUPANCY AND BOOKINGS */}
        <section className="overview-grid">

          {/* ROOM OCCUPANCY */}
          <div className="modern-panel occupancy-panel">

            <div className="panel-heading">
              <div>
                <h2>Room Occupancy</h2>
                <p>Current hostel capacity overview</p>
              </div>

              <Building2 size={21} />
            </div>

            <div className="occupancy-content">

              <div
                className="occupancy-chart"
                style={{
                  "--occupancy": `${occupancy}%`
                }}
              >
                <div className="occupancy-center">
                  <strong>
                    {loading ? "—" : `${occupancy}%`}
                  </strong>
                  <span>Occupied</span>
                </div>
              </div>

              <div className="occupancy-legend">

                <div>
                  <span className="legend-dot occupied-dot"></span>

                  <div>
                    <strong>{occupiedBeds}</strong>
                    <p>Occupied Beds</p>
                  </div>
                </div>

                <div>
                  <span className="legend-dot available-dot"></span>

                  <div>
                    <strong>{availableBeds}</strong>
                    <p>Available Beds</p>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* RECENT BOOKINGS */}
          <div className="modern-panel booking-panel">

            <div className="panel-heading">

              <div>
                <h2>Recent Booking Requests</h2>
                <p>Latest student booking activities</p>
              </div>

              <button
                className="view-all"
                onClick={() => navigate("/admin/bookings")}
              >
                View All
                <ChevronRight size={15} />
              </button>

            </div>

            <div className="recent-bookings">

              {loading ? (
                <p className="empty-dashboard">
                  Loading bookings...
                </p>
              ) : recentBookings.length === 0 ? (
                <p className="empty-dashboard">
                  No booking requests yet.
                </p>
              ) : (
                recentBookings.map((booking, index) => (

                  <div
                    className="recent-booking-row"
                    key={booking._id || index}
                  >

                    <div className="booking-user-icon">
                      <Users size={19} />
                    </div>

                    <div className="booking-user-details">
                      <strong>
                        {getStudentName(booking)}
                      </strong>

                      <span>
                        {getRegisterNumber(booking)}
                      </span>
                    </div>

                    <span
                      className={`modern-status ${
                        booking.status?.toLowerCase()
                      }`}
                    >
                      {getStatusIcon(booking.status)}
                      {booking.status || "PENDING"}
                    </span>

                  </div>

                ))
              )}

            </div>
          </div>

        </section>

        {/* AVAILABLE ROOMS */}
        <section className="available-section">

          <div className="available-heading">

            <div>
              <span className="section-label">
                ROOM DISCOVERY
              </span>

              <h2>Available Rooms</h2>

              <p>
                Explore the rooms currently available in your hostel.
              </p>
            </div>

            <button
              className="all-rooms-button"
              onClick={() => navigate("/admin/rooms")}
            >
              Manage All Rooms
              <ChevronRight size={16} />
            </button>

          </div>

          {loading ? (

            <p className="empty-dashboard">
              Loading available rooms...
            </p>

          ) : availableRooms.length === 0 ? (

            <div className="empty-rooms">
              <BedDouble size={35} />
              <h3>No available rooms</h3>
              <p>
                There are currently no rooms with available beds.
              </p>
            </div>

          ) : (

            <div className="modern-room-grid">

              {availableRooms.slice(0, 4).map((room, index) => (

                <article
                  className="modern-room-card"
                  key={room._id || index}
                >

                  <div className="room-image-wrap">

                    <img
                      src={roomImages[index % roomImages.length]}
                      alt={`Room ${room.roomNumber}`}
                      loading="lazy"
                    />

                    <span className="room-number">
                      {room.roomNumber}
                    </span>

                    <span className="room-available-badge">
                      Available
                    </span>

                  </div>

                  <div className="modern-room-info">

                    <h3>Room {room.roomNumber}</h3>

                    <div className="room-meta">

                      <span>
                        <BedDouble size={15} />
                        {room.roomType || "Shared"} ({room.capacity} Bed)
                      </span>

                      <span>
                        <Building2 size={15} />
                        Block {room.block} · Floor {room.floor}
                      </span>

                    </div>

                    <div className="room-facility-list">

                      {(room.facilities || [])
                        .slice(0, 3)
                        .map((facility, i) => (

                          <span key={i}>
                            {facility.toLowerCase().includes("wifi") ? (
                              <Wifi size={14} />
                            ) : facility.toLowerCase().includes("ac") ? (
                              <Wind size={14} />
                            ) : (
                              <Armchair size={14} />
                            )}

                            {facility}
                          </span>

                        ))}

                    </div>

                    <div className="room-capacity">
                      <span>Available beds</span>

                      <strong>
                        {Math.max(
                          0,
                          Number(room.capacity || 0) -
                          Number(room.occupied || 0)
                        )} / {room.capacity}
                      </strong>
                    </div>

                    <button
                      className="room-manage-button"
                      onClick={() => navigate("/admin/rooms")}
                    >
                      Manage Room
                      <ChevronRight size={16} />
                    </button>

                  </div>
                </article>

              ))}

            </div>

          )}

        </section>

        <footer className="modern-footer">
          © 2026 Smart Hostel Room Allocation Portal
        </footer>

      </main>
    </div>
  );
}

export default AdminDashboard;
