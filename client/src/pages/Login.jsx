
import { useState } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import axios from "axios";
import {
  Mail,
  LockKeyhole,
  ArrowRight,
  GraduationCap,
  KeyRound,
  Eye,
  EyeOff
} from "lucide-react";
import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const selectedRole = location.state?.loginRole || "STUDENT";
  const isAdmin = selectedRole === "ADMIN";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const successMessage = location.state?.message;

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await axios.post(
        "https://smart-hostel-backend-4izg.onrender.com/api/auth/login",
        {
          email: email.trim().toLowerCase(),
          password: password.trim()
        }
      );

      const { token, user } = response.data;

      if (!token || !user) {
        throw new Error("Invalid login response from server");
      }

      if (user.role !== selectedRole) {
        setError(
          isAdmin
            ? "This account is not registered as an administrator."
            : "This account is not registered as a student."
        );
        return;
      }

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      navigate(isAdmin ? "/admin" : "/student", {
        replace: true
      });

    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        "Unable to login. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`login-page ${isAdmin ? "admin-login" : "student-login"}`}>

      <div className="login-decoration login-decoration-one"></div>
      <div className="login-decoration login-decoration-two"></div>
      <div className="login-decoration login-decoration-three"></div>

      <div className="login-card">

        <div className="login-brand">
          <div className="login-logo">
            {isAdmin ? (
              <KeyRound size={27} />
            ) : (
              <GraduationCap size={30} />
            )}
          </div>

          <div className="login-brand-name">
            SMART HOSTEL
          </div>

          <div className="login-brand-subtitle">
            ROOM ALLOCATION PORTAL
          </div>
        </div>

        <div className="login-heading">
          <h1>
            {isAdmin ? "Welcome Back" : "Login to Your Account"}
          </h1>

          <p>
            {isAdmin
              ? "Sign in to access the administration portal."
              : "Sign in to continue to your student portal."}
          </p>
        </div>

        {successMessage && (
          <div className="login-message login-success">
            {successMessage}
          </div>
        )}

        {error && (
          <div className="login-message login-error">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin}>

          <div className="login-form-group">
            <label>Email Address</label>

            <div className="login-input-wrapper">
              <Mail size={18} />

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="username"
                required
              />
            </div>
          </div>

          <div className="login-form-group">
            <label>Password</label>

            <div className="login-input-wrapper">
              <LockKeyhole size={18} />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="login-submit-button"
            disabled={loading}
          >
            {loading ? "Signing in..." : "SIGN IN"}
            {!loading && <ArrowRight size={17} />}
          </button>

        </form>

        {!isAdmin && (
          <div className="login-signup">
            <span>New student?</span>
            <Link to="/signup">Create Student Account</Link>
          </div>
        )}

        <div className="login-back">
          <Link to="/roles">← Back to role selection</Link>
        </div>

        <div className="login-footer">
          © 2026 Smart Hostel Room Allocation Portal
        </div>

      </div>
    </div>
  );
}

export default Login;
