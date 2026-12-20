import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { Building2, UserPlus } from "lucide-react";

function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    registerNumber: "",
    password: "",
    confirmPassword: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!/^\d{10}$/.test(form.phone)) {
      setError("Enter a valid 10-digit phone number.");
      return;
    }

    if (form.password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    try {
      setLoading(true);

      await axios.post("https://smart-hostel-backend-4izg.onrender.com/api/auth/register", {
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        phone: form.phone.trim(),
        registerNumber: form.registerNumber.trim(),
        password: form.password
      });

      navigate("/login", {
        state: {
          message: "Registration successful. Please log in."
        }
      });

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "12px",
    marginTop: "7px",
    border: "1px solid #d1d5db",
    borderRadius: "7px",
    boxSizing: "border-box",
    fontSize: "14px"
  };

  const labelStyle = {
    display: "block",
    marginBottom: "15px",
    color: "#374151",
    fontSize: "14px",
    fontWeight: "600"
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f1f5f9",
        padding: "25px"
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "460px",
          background: "#ffffff",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.08)"
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "25px" }}>
          <Building2 size={40} color="#2563eb" />

          <h1 style={{ margin: "10px 0 5px", color: "#1e293b" }}>
            Student Registration
          </h1>

          <p style={{ color: "#64748b", fontSize: "14px" }}>
            Create your Smart Hostel account
          </p>
        </div>

        {error && (
          <div
            style={{
              background: "#fee2e2",
              color: "#b91c1c",
              padding: "11px",
              borderRadius: "6px",
              marginBottom: "15px",
              fontSize: "14px"
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <label style={labelStyle}>
            Full Name
            <input
              style={inputStyle}
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your full name"
              minLength={2}
              maxLength={100}
              required
            />
          </label>

          <label style={labelStyle}>
            Email Address
            <input
              style={inputStyle}
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </label>

          <label style={labelStyle}>
            Phone Number
            <input
              style={inputStyle}
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="10-digit phone number"
              maxLength={10}
              required
            />
          </label>

          <label style={labelStyle}>
            Register Number
            <input
              style={inputStyle}
              type="text"
              name="registerNumber"
              value={form.registerNumber}
              onChange={handleChange}
              placeholder="Enter your register number"
              required
            />
          </label>

          <label style={labelStyle}>
            Password
            <input
              style={inputStyle}
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Create a password"
              minLength={6}
              required
            />
          </label>

          <label style={labelStyle}>
            Confirm Password
            <input
              style={inputStyle}
              type="password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Re-enter your password"
              required
            />
          </label>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "13px",
              background: loading ? "#93c5fd" : "#2563eb",
              color: "#ffffff",
              border: "none",
              borderRadius: "7px",
              fontSize: "15px",
              fontWeight: "600",
              cursor: loading ? "not-allowed" : "pointer"
            }}
          >
            <UserPlus
              size={17}
              style={{ verticalAlign: "middle", marginRight: "7px" }}
            />
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: "20px", fontSize: "14px" }}>
          Already have an account?{" "}
          <Link
            to="/login"
            style={{ color: "#2563eb", fontWeight: "600" }}
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;