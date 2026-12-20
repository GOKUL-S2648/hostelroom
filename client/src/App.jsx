
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";

import LandingView from "./pages/LandingView";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import RoleSelection from "./pages/RoleSelection";

import StudentDashboard from "./pages/student/StudentDashboard";
import AvailableRooms from "./pages/student/AvailableRooms";
import RoomDetails from "./pages/student/RoomDetails";
import MyBookings from "./pages/student/MyBookings";
import StudentProfile from "./pages/student/StudentProfile";
import StudentSupport from "./pages/student/StudentSupport";

import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageRooms from "./pages/admin/ManageRooms";
import ManageStudents from "./pages/admin/ManageStudents";
import ManageBookings from "./pages/admin/ManageBookings";
import Reports from "./pages/admin/Reports";
import AdminSupport from "./pages/admin/AdminSupport";

function App() {
  const navigate = useNavigate();

  return (
    <Routes>
      {/* Landing Page */}
      <Route
        path="/"
        element={
          <LandingView
            onEnter={() => navigate("/roles")}
          />
        }
      />

      {/* Authentication */}
      <Route path="/roles" element={<RoleSelection />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Student */}
      <Route path="/student" element={<StudentDashboard />} />
      <Route path="/student/rooms" element={<AvailableRooms />} />
      <Route path="/student/rooms/:id" element={<RoomDetails />} />
      <Route path="/student/bookings" element={<MyBookings />} />
      <Route path="/student/profile" element={<StudentProfile />} />
      <Route path="/student/support" element={<StudentSupport />} />

      {/* Admin */}
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/admin/rooms" element={<ManageRooms />} />
      <Route path="/admin/students" element={<ManageStudents />} />
      <Route path="/admin/bookings" element={<ManageBookings />} />
      <Route path="/admin/reports" element={<Reports />} />
      <Route path="/admin/support" element={<AdminSupport />} />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
