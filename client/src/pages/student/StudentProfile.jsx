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
  Mail,
  Phone,
  IdCard,
  ShieldCheck,
  RefreshCw,
  UserRound
} from "lucide-react";

function StudentProfile() {
  const navigate = useNavigate();

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProfile = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login", { replace: true });
        return;
      }

      const response = await axios.get(
        "https://smart-hostel-backend-4izg.onrender.com/api/auth/profile",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const profile = response.data.user;

      if (!profile) {
        throw new Error("Profile information was not returned.");
      }

      // Prevent administrator details from appearing in Student Portal
      if (profile.role !== "STUDENT") {
        if (profile.role === "ADMIN") {
          navigate("/admin", { replace: true });
          return;
        }

        throw new Error("Invalid student account. Please log in again.");
      }

      setStudent(profile);

      // Keep the logged-in student information updated
      localStorage.setItem("user", JSON.stringify(profile));

    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "Unable to load student profile."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  const profileItems = [
    { label: "Full Name", value: student?.name, icon: UserRound },
    { label: "Email Address", value: student?.email, icon: Mail },
    { label: "Phone Number", value: student?.phone, icon: Phone },
    { label: "Register Number", value: student?.registerNumber, icon: IdCard },
    { label: "Account Role", value: student?.role, icon: ShieldCheck }
  ];

  return (
    <div className="student-layout profile-pro-layout">

      <aside className="student-sidebar">
        <div className="sidebar-brand">
          <Building2 size={25} />
          <h2>Smart Hostel</h2>
        </div>

        <p className="sidebar-caption">MAIN MENU</p>

        <nav>
          <button className="sidebar-link" onClick={() => navigate("/student")}>
            <Home size={18} />
            Dashboard
          </button>

          <button className="sidebar-link" onClick={() => navigate("/student/rooms")}>
            <BedDouble size={18} />
            Available Rooms
          </button>

          <button className="sidebar-link" onClick={() => navigate("/student/bookings")}>
            <ClipboardList size={18} />
            My Bookings
          </button>

          <button className="sidebar-link active" onClick={() => navigate("/student/profile")}>
            <User size={18} />
            My Profile
          </button>
        </nav>

        <button className="logout-button" onClick={handleLogout}>
          <LogOut size={18} />
          Logout
        </button>
      </aside>

      <main className="student-main profile-pro-main">

        <header className="profile-pro-header">
          <div>
            <span className="profile-pro-eyebrow">STUDENT PORTAL</span>
            <h1>My Profile</h1>
            <p>Manage and view your personal account information.</p>
          </div>

          <button
            className="profile-pro-refresh"
            onClick={fetchProfile}
            disabled={loading}
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </header>

        {loading && (
          <div className="profile-pro-message">
            Loading your profile...
          </div>
        )}

        {error && (
          <div className="profile-pro-error">
            {error}
            <button onClick={fetchProfile}>Try Again</button>
          </div>
        )}

        {!loading && !error && student && (
          <>
            <section className="profile-pro-card">

              <div className="profile-pro-cover"></div>

              <div className="profile-pro-identity">

                <div className="profile-pro-avatar">
                  {student.name?.charAt(0)?.toUpperCase() || "S"}
                </div>

                <div className="profile-pro-name">
                  <h2>{student.name}</h2>
                  <p>{student.email}</p>

                  <span className="profile-pro-role">
                    <ShieldCheck size={14} />
                    STUDENT ACCOUNT
                  </span>
                </div>

                <div className="profile-pro-active">
                  <span></span>
                  Registered Account
                </div>

              </div>

              <div className="profile-pro-divider"></div>

              <div className="profile-pro-section-heading">
                <div>
                  <span>ACCOUNT DETAILS</span>
                  <h3>Personal Information</h3>
                  <p>Your registered student information is displayed below.</p>
                </div>
              </div>

              <div className="profile-pro-grid">
                {profileItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div className="profile-pro-item" key={item.label}>
                      <div className="profile-pro-item-icon">
                        <Icon size={20} />
                      </div>

                      <div className="profile-pro-item-content">
                        <span>{item.label}</span>
                        <strong>{item.value || "Not provided"}</strong>
                      </div>
                    </div>
                  );
                })}
              </div>

            </section>

            <footer className="profile-pro-footer">
              © 2026 Smart Hostel Room Allocation Portal
            </footer>
          </>
        )}

      </main>
    </div>
  );
}

export default StudentProfile;