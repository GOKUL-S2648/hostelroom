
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
  Clock,
  CheckCircle,
  XCircle,
  GraduationCap
} from "lucide-react";

import "./AdminPages.css";

function Reports() {
  const navigate = useNavigate();

  const [rooms, setRooms] = useState([]);
  const [students, setStudents] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const fetchReports = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login", { replace: true });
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
        "Unable to load hostel reports."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  // Room calculations
  const totalCapacity = rooms.reduce(
    (sum, room) => sum + Number(room.capacity || 0), 0
  );

  const occupiedBeds = rooms.reduce(
    (sum, room) => sum + Number(room.occupied || 0), 0
  );

  const availableBeds = Math.max(
    0, totalCapacity - occupiedBeds
  );

  const occupancyRate = totalCapacity > 0
    ? Math.round((occupiedBeds / totalCapacity) * 100)
    : 0;

  const availableRooms = rooms.filter(
    room =>
      room.status === "AVAILABLE" &&
      Number(room.occupied || 0) < Number(room.capacity || 0)
  ).length;

  // Booking calculations
  const pending = bookings.filter(
    booking => booking.status === "PENDING"
  ).length;

  const approved = bookings.filter(
    booking => booking.status === "APPROVED"
  ).length;

  const rejected = bookings.filter(
    booking => booking.status === "REJECTED"
  ).length;

  const menuItems = [
    { label: "Dashboard", path: "/admin", icon: LayoutDashboard },
    { label: "Manage Rooms", path: "/admin/rooms", icon: BedDouble },
    { label: "Manage Students", path: "/admin/students", icon: Users },
    { label: "Manage Bookings", path: "/admin/bookings", icon: ClipboardList },
    { label: "Reports", path: "/admin/reports", icon: BarChart3 }
  ];

  const statCards = [
    {
      label: "Total Rooms",
      value: rooms.length,
      icon: BedDouble,
      color: "stat-blue"
    },
    {
      label: "Registered Students",
      value: students.length,
      icon: Users,
      color: "stat-green"
    },
    {
      label: "Available Rooms",
      value: availableRooms,
      icon: Building2,
      color: "stat-orange"
    },
    {
      label: "Total Bookings",
      value: bookings.length,
      icon: ClipboardList,
      color: "stat-purple"
    }
  ];

  const bookingCards = [
    {
      label: "Pending Requests",
      value: pending,
      icon: Clock,
      color: "stat-orange"
    },
    {
      label: "Approved Bookings",
      value: approved,
      icon: CheckCircle,
      color: "stat-green"
    },
    {
      label: "Rejected Bookings",
      value: rejected,
      icon: XCircle,
      color: "stat-purple"
    }
  ];

  return (
    <div className="modern-admin">

      {/* Sidebar */}
      <aside className="modern-sidebar">
        <div className="modern-brand">
          <div className="brand-logo">
            <Building2 size={23} />
          </div>
          <h2>Smart Hostel</h2>
        </div>

        <p className="sidebar-heading">MAIN MENU</p>

        <nav className="modern-nav">
          {menuItems.map(item => {
            const Icon = item.icon;

            return (
              <button
                key={item.path}
                className={`modern-nav-link ${
                  item.path === "/admin/reports" ? "active" : ""
                }`}
                onClick={() => navigate(item.path)}
              >
                <Icon size={18} />
                <span>{item.label}</span>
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
              <small>Admin Account</small>
            </div>
          </div>

          <button className="modern-logout" onClick={handleLogout}>
            <LogOut size={17} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="modern-main">

        {/* Header */}
        <header className="modern-topbar">
          <div>
            <p className="page-eyebrow">ADMINISTRATION</p>
            <h1 className="topbar-title">Hostel Reports</h1>
            <p className="page-subtitle">
              View hostel rooms, students and booking statistics.
            </p>
          </div>

          <button className="modern-refresh" onClick={fetchReports}>
            <RefreshCw size={16} />
            Refresh
          </button>
        </header>

        {error && (
          <div className="admin-error">{error}</div>
        )}

        {/* Hero */}
        <section className="admin-hero">
          <div>
            <p className="hero-eyebrow">REPORTING OVERVIEW</p>
            <h2>Hostel Performance Report</h2>
            <p>
              Monitor room occupancy and student booking activity.
            </p>
          </div>
          <BarChart3 size={60} />
        </section>

        {/* General Statistics */}
        <section>
          <div className="admin-toolbar">
            <div>
              <h2>General Statistics</h2>
              <p className="section-description">
                Overview of hostel operations
              </p>
            </div>
          </div>

          <div className="admin-stats-grid">
            {statCards.map(item => {
              const Icon = item.icon;

              return (
                <div className="admin-stat-card" key={item.label}>
                  <div className={`stat-icon ${item.color}`}>
                    <Icon size={23} />
                  </div>

                  <div>
                    <p>{item.label}</p>
                    <h3>{loading ? "—" : item.value}</h3>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Occupancy Report */}
        <section className="admin-card">
          <div className="admin-toolbar">
            <div>
              <h2>Room Occupancy Report</h2>
              <p className="section-description">
                Current hostel bed capacity and occupancy
              </p>
            </div>
          </div>

          <div className="report-metrics">
            <div>
              <p>Total Capacity</p>
              <h2>{loading ? "—" : `${totalCapacity} Beds`}</h2>
            </div>

            <div>
              <p>Occupied Beds</p>
              <h2 className="metric-blue">
                {loading ? "—" : occupiedBeds}
              </h2>
            </div>

            <div>
              <p>Available Beds</p>
              <h2 className="metric-green">
                {loading ? "—" : availableBeds}
              </h2>
            </div>

            <div>
              <p>Occupancy Rate</p>
              <h2 className="metric-purple">
                {loading ? "—" : `${occupancyRate}%`}
              </h2>
            </div>
          </div>

          <div className="occupancy-progress">
            <div
              className="occupancy-progress-fill"
              style={{
                width: `${loading ? 0 : occupancyRate}%`
              }}
            />
          </div>

          <p className="occupancy-caption">
            {loading
              ? "Calculating occupancy..."
              : `${occupancyRate}% of the total hostel bed capacity is occupied.`}
          </p>
        </section>

        {/* Booking Summary */}
        <section className="admin-card">
          <div className="admin-toolbar">
            <div>
              <h2>Booking Summary</h2>
              <p className="section-description">
                Overview of booking request status
              </p>
            </div>
          </div>

          <div className="admin-stats-grid booking-summary-grid">
            {bookingCards.map(item => {
              const Icon = item.icon;

              return (
                <div className="admin-stat-card" key={item.label}>
                  <div className={`stat-icon ${item.color}`}>
                    <Icon size={23} />
                  </div>

                  <div>
                    <p>{item.label}</p>
                    <h3>{loading ? "—" : item.value}</h3>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Room Details */}
        <section className="admin-card">
          <div className="admin-toolbar">
            <div>
              <h2>Room Occupancy Details</h2>
              <p className="section-description">
                Room-wise capacity and availability
              </p>
            </div>
          </div>

          {loading ? (
            <div className="admin-loading">
              Loading room details...
            </div>
          ) : rooms.length === 0 ? (
            <div className="empty-state">
              <BedDouble size={40} />
              <h3>No rooms found</h3>
              <p>Room information will appear here.</p>
            </div>
          ) : (
            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>ROOM NUMBER</th>
                    <th>BLOCK</th>
                    <th>CAPACITY</th>
                    <th>OCCUPIED</th>
                    <th>AVAILABLE BEDS</th>
                    <th>STATUS</th>
                  </tr>
                </thead>

                <tbody>
                  {rooms.map(room => (
                    <tr key={room._id}>
                      <td>
                        <strong>{room.roomNumber}</strong>
                      </td>

                      <td>{room.block || "-"}</td>

                      <td>{room.capacity}</td>

                      <td>{room.occupied || 0}</td>

                      <td>
                        {Math.max(
                          0,
                          Number(room.capacity || 0) -
                          Number(room.occupied || 0)
                        )}
                      </td>

                      <td>
                        <span className={`status-badge ${
                          room.status === "AVAILABLE"
                            ? "available"
                            : "maintenance"
                        }`}>
                          {room.status || "N/A"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <footer className="admin-footer">
          © 2026 Smart Hostel Room Allocation Portal
        </footer>

      </main>
    </div>
  );
}

export default Reports;
