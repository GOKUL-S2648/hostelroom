
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  LayoutDashboard,
  BedDouble,
  ClipboardList,
  UserRound,
  LifeBuoy,
  LogOut,
  Building2,
  ArrowUpRight,
  RefreshCw,
  CheckCircle2,
  Clock3,
  Sparkles
} from "lucide-react";

import "./StudentPages.css";

function StudentDashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const firstName = user.name
    ? user.name.trim().split(" ")[0]
    : "Student";

  const fetchRooms = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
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

      const data = response.data;
      setRooms(Array.isArray(data) ? data : data.rooms || []);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load room information."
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

  const availableRooms = rooms.filter(room => {
    const occupied = Number(room.occupied || 0);
    const capacity = Number(room.capacity || 0);

    return (
      room.status?.toUpperCase() === "AVAILABLE" &&
      occupied < capacity
    );
  }).length;

  const menuItems = [
    {
      label: "Dashboard",
      icon: LayoutDashboard,
      path: "/student"
    },
    {
      label: "Available Rooms",
      icon: BedDouble,
      path: "/student/rooms"
    },
    {
      label: "My Bookings",
      icon: ClipboardList,
      path: "/student/bookings"
    },
    {
      label: "My Profile",
      icon: UserRound,
      path: "/student/profile"
    },
    {
      label: "Support Desk",
      icon: LifeBuoy,
      path: "/student/support"
    }
  ];

  const quickActions = [
    {
      title: "Find Your Room",
      description:
        "Explore available rooms and choose the one that suits you.",
      icon: BedDouble,
      button: "Browse Rooms",
      path: "/student/rooms",
      color: "blue"
    },
    {
      title: "Track Your Bookings",
      description:
        "Check the latest status of your hostel booking requests.",
      icon: ClipboardList,
      button: "View Bookings",
      path: "/student/bookings",
      color: "purple"
    },
    {
      title: "Personal Information",
      description:
        "View your student account information.",
      icon: UserRound,
      button: "View Profile",
      path: "/student/profile",
      color: "green"
    }
  ];

  return (
    <div className="student-layout">

      {/* SIDEBAR */}
      <aside className="student-sidebar">

        <div className="student-brand">
          <div className="student-brand-icon">
            <Building2 size={24} />
          </div>

          <div>
            <h2>Smart Hostel</h2>
            <span>ROOM ALLOCATION PORTAL</span>
          </div>
        </div>

        <div className="student-role-label">
          STUDENT PORTAL
        </div>

        <nav className="student-nav">

          {menuItems.map(item => {
            const Icon = item.icon;
            const active = item.path === "/student";

            return (
              <button
                key={item.path}
                type="button"
                className={`student-nav-link ${
                  active ? "active" : ""
                }`}
                onClick={() => navigate(item.path)}
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </button>
            );
          })}

        </nav>

        <div className="student-sidebar-bottom">

          <div className="student-sidebar-profile">
            <div className="student-small-avatar">
              {firstName.charAt(0).toUpperCase()}
            </div>

            <div>
              <strong>{user.name || "Student"}</strong>
              <span>Student Account</span>
            </div>
          </div>

          <button
            className="student-logout"
            onClick={handleLogout}
          >
            <LogOut size={18} />
            Logout
          </button>

        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="student-main">

        <header className="student-topbar">

          <div>
            <span className="student-breadcrumb">
              Student Portal / Dashboard
            </span>

            <h1>Dashboard</h1>

            <p>
              Manage your hostel activities from one place.
            </p>
          </div>

          <div className="student-topbar-user">

            <div className="student-top-avatar">
              {firstName.charAt(0).toUpperCase()}
            </div>

            <div>
              <strong>{user.name || "Student"}</strong>
              <span>Student</span>
            </div>

          </div>

        </header>

        {error && (
          <div className="student-error">
            {error}
            <button onClick={fetchRooms}>Try Again</button>
          </div>
        )}

        {/* WELCOME BANNER */}
        <section className="student-welcome-banner">

          <div className="student-welcome-content">

            <span className="welcome-tag">
              <Sparkles size={15} />
              YOUR HOSTEL, YOUR SPACE
            </span>

            <h2>Welcome back, {firstName}!</h2>

            <p>
              Find a comfortable place to stay, manage your room
              bookings and keep your hostel information updated.
            </p>

            <button
              className="welcome-action"
              onClick={() => navigate("/student/rooms")}
            >
              Explore Available Rooms
              <ArrowUpRight size={18} />
            </button>

          </div>

          <div className="welcome-illustration">
            <Building2 size={105} strokeWidth={1.2} />
            <div className="welcome-illustration-circle"></div>
          </div>

        </section>

        {/* OVERVIEW */}
        <section className="student-overview-section">

          <div className="student-section-heading">

            <div>
              <h2>Your Overview</h2>
              <p>
                A quick look at hostel room availability.
              </p>
            </div>

            <button
              className="student-refresh"
              onClick={fetchRooms}
              disabled={loading}
            >
              <RefreshCw size={16} />
              Refresh
            </button>

          </div>

          <div className="student-overview-grid">

            <div className="student-overview-card">

              <div className="overview-card-top">
                <div className="overview-icon overview-blue">
                  <BedDouble size={23} />
                </div>
                <span className="overview-label">ROOMS</span>
              </div>

              <h3>{loading ? "..." : rooms.length}</h3>
              <p>Total hostel rooms</p>

            </div>

            <div className="student-overview-card">

              <div className="overview-card-top">
                <div className="overview-icon overview-green">
                  <CheckCircle2 size={23} />
                </div>
                <span className="overview-label">AVAILABLE</span>
              </div>

              <h3>{loading ? "..." : availableRooms}</h3>
              <p>Rooms available to explore</p>

            </div>

            <div className="student-overview-card">

              <div className="overview-card-top">
                <div className="overview-icon overview-purple">
                  <ClipboardList size={23} />
                </div>
                <span className="overview-label">BOOKINGS</span>
              </div>

              <h3>Manage</h3>
              <p>Track your booking requests</p>

              <button
                className="overview-text-link"
                onClick={() => navigate("/student/bookings")}
              >
                View bookings
                <ArrowUpRight size={15} />
              </button>

            </div>

          </div>

        </section>

        {/* QUICK ACCESS */}
        <section className="student-quick-section">

          <div className="student-section-heading">
            <div>
              <h2>Quick Access</h2>
              <p>Choose what you want to do next.</p>
            </div>
          </div>

          <div className="student-quick-grid">

            {quickActions.map(item => {
              const Icon = item.icon;

              return (
                <div
                  className="student-quick-card"
                  key={item.title}
                >

                  <div className={`quick-action-icon action-${item.color}`}>
                    <Icon size={25} />
                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                  <button
                    onClick={() => navigate(item.path)}
                  >
                    {item.button}
                    <ArrowUpRight size={17} />
                  </button>

                </div>
              );
            })}

          </div>

        </section>

        {/* HELP / SUPPORT */}
        <section
          className="student-help-banner"
          onClick={() => navigate("/student/support")}
          role="button"
          tabIndex={0}
          onKeyDown={event => {
            if (event.key === "Enter" || event.key === " ") {
              navigate("/student/support");
            }
          }}
          style={{ cursor: "pointer" }}
        >

          <div className="student-help-icon">
            <LifeBuoy size={23} />
          </div>

          <div>
            <h3>Need assistance?</h3>
            <p>
              Raise a support request and contact your hostel
              administrator.
            </p>
          </div>

          <ArrowUpRight size={20} />

        </section>

        <footer className="student-footer">
          © 2026 Smart Hostel Room Allocation Portal
        </footer>

      </main>

    </div>
  );
}

export default StudentDashboard;
