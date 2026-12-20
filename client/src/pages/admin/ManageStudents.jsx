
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
  Search,
  Mail,
  Phone,
  IdCard,
  GraduationCap
} from "lucide-react";

import "./AdminPages.css";

function ManageStudents() {
  const navigate = useNavigate();

  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const fetchStudents = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      const response = await axios.get(
        "https://smart-hostel-backend-4izg.onrender.com/api/students",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setStudents(response.data.students || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load student information."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  const filteredStudents = students.filter((student) => {
    const query = search.toLowerCase();

    return (
      student.name?.toLowerCase().includes(query) ||
      student.email?.toLowerCase().includes(query) ||
      student.phone?.toLowerCase().includes(query) ||
      student.registerNumber?.toLowerCase().includes(query)
    );
  });

  const menuItems = [
    [LayoutDashboard, "Dashboard", "/admin"],
    [BedDouble, "Manage Rooms", "/admin/rooms"],
    [Users, "Manage Students", "/admin/students"],
    [ClipboardList, "Manage Bookings", "/admin/bookings"],
    [BarChart3, "Reports", "/admin/reports"]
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
          {menuItems.map(([Icon, title, path]) => (
            <button
              key={path}
              className={`modern-nav-link ${
                path === "/admin/students" ? "active" : ""
              }`}
              onClick={() => navigate(path)}
            >
              <Icon size={18} />
              <span>{title}</span>
            </button>
          ))}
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

          <button className="modern-logout" onClick={logout}>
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
            <h1 className="topbar-title">Manage Students</h1>
            <p className="page-subtitle">
              Welcome back, {user.name || "Administrator"}.
              View and manage registered hostel students.
            </p>
          </div>

          <button className="modern-refresh" onClick={fetchStudents}>
            <RefreshCw size={16} />
            Refresh
          </button>
        </header>

        {error && (
          <div className="admin-error">{error}</div>
        )}

        {/* Hero Banner */}
        <section className="admin-hero">
          <div>
            <p className="hero-eyebrow">STUDENT MANAGEMENT</p>
            <h2>Registered Student Information</h2>
            <p>
              View student accounts and their registration details.
            </p>
          </div>
          <GraduationCap size={60} />
        </section>

        {/* Statistics */}
        <section className="admin-stats-grid">
          <div className="admin-stat-card">
            <div className="stat-icon stat-blue">
              <Users size={23} />
            </div>
            <div>
              <p>Total Registered Students</p>
              <h3>{loading ? "..." : students.length}</h3>
            </div>
          </div>

          <div className="admin-stat-card">
            <div className="stat-icon stat-green">
              <GraduationCap size={23} />
            </div>
            <div>
              <p>Search Results</p>
              <h3>{loading ? "..." : filteredStudents.length}</h3>
            </div>
          </div>
        </section>

        {/* Student Directory */}
        <section className="admin-card">

          <div className="admin-toolbar">
            <div>
              <h2>Student Directory</h2>
              <p className="section-description">
                Registered student account details
              </p>
            </div>

            <div className="student-search">
              <Search size={17} />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search students..."
              />
            </div>
          </div>

          {loading ? (
            <div className="admin-loading">
              Loading student information...
            </div>
          ) : filteredStudents.length === 0 ? (
            <div className="empty-state">
              <Users size={40} />
              <h3>No students found</h3>
              <p>
                {search
                  ? "Try another search term."
                  : "No student accounts are registered yet."}
              </p>
            </div>
          ) : (
            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>STUDENT</th>
                    <th>EMAIL ADDRESS</th>
                    <th>PHONE NUMBER</th>
                    <th>REGISTER NUMBER</th>
                    <th>ROLE</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredStudents.map((student) => (
                    <tr key={student._id}>
                      <td>
                        <div className="student-profile">
                          <div className="student-avatar">
                            {student.name?.charAt(0)?.toUpperCase() || "S"}
                          </div>
                          <strong>{student.name || "N/A"}</strong>
                        </div>
                      </td>

                      <td>
                        <span className="student-detail">
                          <Mail size={15} />
                          {student.email || "Not provided"}
                        </span>
                      </td>

                      <td>
                        <span className="student-detail">
                          <Phone size={15} />
                          {student.phone || "Not provided"}
                        </span>
                      </td>

                      <td>
                        <span className="student-detail">
                          <IdCard size={15} />
                          {student.registerNumber || "Not provided"}
                        </span>
                      </td>

                      <td>
                        <span className="student-role">
                          {student.role || "STUDENT"}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {!loading && (
            <p className="student-count">
              Showing {filteredStudents.length} of {students.length} students
            </p>
          )}
        </section>

        <footer className="admin-footer">
          © 2026 Smart Hostel Room Allocation Portal
        </footer>

      </main>
    </div>
  );
}

export default ManageStudents;
