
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
  Check,
  X,
  CalendarDays
} from "lucide-react";

import "./AdminPages.css";

function ManageBookings() {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [processingId, setProcessingId] = useState(null);

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const token = localStorage.getItem("token");

  const config = {
    headers: {
      Authorization: `Bearer ${token}`
    }
  };

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError("");

      if (!token) {
        navigate("/login", { replace: true });
        return;
      }

      const response = await axios.get(
        "https://smart-hostel-backend-4izg.onrender.com/api/bookings",
        config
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
    navigate("/login", { replace: true });
  };

  const handleApprove = async (bookingId) => {
    try {
      setProcessingId(bookingId);
      setError("");
      setMessage("");

      await axios.put(
        `https://smart-hostel-backend-4izg.onrender.com/api/bookings/${bookingId}/approve`,
        {},
        config
      );

      setMessage("Booking approved successfully.");
      await fetchBookings();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to approve booking."
      );
    } finally {
      setProcessingId(null);
    }
  };

  const handleReject = async (bookingId) => {
    const confirmed = window.confirm(
      "Are you sure you want to reject this booking?"
    );

    if (!confirmed) return;

    try {
      setProcessingId(bookingId);
      setError("");
      setMessage("");

      await axios.put(
        `https://smart-hostel-backend-4izg.onrender.com/api/bookings/${bookingId}/reject`,
        { remarks: "Booking rejected by admin" },
        config
      );

      setMessage("Booking rejected successfully.");
      await fetchBookings();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to reject booking."
      );
    } finally {
      setProcessingId(null);
    }
  };

  const getStudentName = (student) => {
    if (!student) return "Unknown Student";
    if (typeof student === "string") return student;

    return student.name || student.email || "Unknown Student";
  };

  const getStudentRegister = (student) => {
    if (!student || typeof student === "string") return "";

    return student.registerNumber || "";
  };

  const getRoomNumber = (room) => {
    if (!room) return "Room unavailable";
    if (typeof room === "string") return room;

    return room.roomNumber || "Room unavailable";
  };

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN");
  };

  const summary = [
    {
      label: "Total Bookings",
      value: bookings.length,
      icon: ClipboardList,
      color: "stat-blue"
    },
    {
      label: "Pending Requests",
      value: bookings.filter(
        b => b.status === "PENDING"
      ).length,
      icon: CalendarDays,
      color: "stat-orange"
    },
    {
      label: "Approved",
      value: bookings.filter(
        b => b.status === "APPROVED"
      ).length,
      icon: Check,
      color: "stat-green"
    },
    {
      label: "Rejected",
      value: bookings.filter(
        b => b.status === "REJECTED"
      ).length,
      icon: X,
      color: "stat-purple"
    }
  ];

  const menuItems = [
    { label: "Dashboard", path: "/admin", icon: LayoutDashboard },
    { label: "Manage Rooms", path: "/admin/rooms", icon: BedDouble },
    { label: "Manage Students", path: "/admin/students", icon: Users },
    { label: "Manage Bookings", path: "/admin/bookings", icon: ClipboardList },
    { label: "Reports", path: "/admin/reports", icon: BarChart3 }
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
                  item.path === "/admin/bookings" ? "active" : ""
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
            <h1 className="topbar-title">Manage Bookings</h1>
            <p className="page-subtitle">
              View and manage student room booking requests.
            </p>
          </div>

          <button className="modern-refresh" onClick={fetchBookings}>
            <RefreshCw size={16} />
            Refresh
          </button>
        </header>

        {/* Hero */}
        <section className="admin-hero">
          <div>
            <p className="hero-eyebrow">BOOKING MANAGEMENT</p>
            <h2>Student Booking Requests</h2>
            <p>
              Review, approve and manage hostel accommodation requests.
            </p>
          </div>
          <ClipboardList size={60} />
        </section>

        {/* Messages */}
        {message && (
          <div className="booking-success">
            <Check size={17} />
            {message}
          </div>
        )}

        {error && (
          <div className="admin-error">{error}</div>
        )}

        {/* Statistics */}
        <section>
          <div className="admin-toolbar">
            <div>
              <h2>Booking Statistics</h2>
              <p className="section-description">
                Overview of hostel booking requests
              </p>
            </div>
          </div>

          <div className="admin-stats-grid">
            {summary.map(item => {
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

        {/* Booking Table */}
        <section className="admin-card">
          <div className="admin-toolbar">
            <div>
              <h2>All Booking Requests</h2>
              <p className="section-description">
                Review and process student accommodation applications.
              </p>
            </div>
          </div>

          {loading ? (
            <div className="admin-loading">
              Loading bookings...
            </div>
          ) : bookings.length === 0 ? (
            <div className="empty-state">
              <ClipboardList size={40} />
              <h3>No booking requests found</h3>
              <p>Student booking requests will appear here.</p>
            </div>
          ) : (
            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>STUDENT</th>
                    <th>ROOM</th>
                    <th>BOOKING DATE</th>
                    <th>STATUS</th>
                    <th>REMARKS</th>
                    <th>ACTIONS</th>
                  </tr>
                </thead>

                <tbody>
                  {bookings.map(booking => (
                    <tr key={booking._id}>
                      <td>
                        <strong>
                          {getStudentName(booking.student)}
                        </strong>

                        <div className="booking-register">
                          {getStudentRegister(booking.student)}
                        </div>
                      </td>

                      <td>{getRoomNumber(booking.room)}</td>

                      <td>
                        <span className="student-detail">
                          <CalendarDays size={15} />
                          {formatDate(
                            booking.requestDate || booking.createdAt
                          )}
                        </span>
                      </td>

                      <td>
                        <span className={`status-badge ${
                          booking.status?.toLowerCase() || "pending"
                        }`}>
                          {booking.status || "PENDING"}
                        </span>
                      </td>

                      <td>
                        {booking.remarks || "-"}
                      </td>

                      <td>
                        {booking.status === "PENDING" ? (
                          <div className="booking-actions">
                            <button
                              className="approve-btn"
                              disabled={processingId === booking._id}
                              onClick={() => handleApprove(booking._id)}
                            >
                              <Check size={14} />
                              {processingId === booking._id
                                ? "Processing..."
                                : "Approve"}
                            </button>

                            <button
                              className="reject-btn"
                              disabled={processingId === booking._id}
                              onClick={() => handleReject(booking._id)}
                            >
                              <X size={14} />
                              Reject
                            </button>
                          </div>
                        ) : (
                          <span className="booking-completed">
                            Completed
                          </span>
                        )}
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

export default ManageBookings;
