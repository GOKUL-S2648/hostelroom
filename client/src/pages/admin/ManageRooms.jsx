
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  LayoutDashboard, BedDouble, Users, ClipboardList, BarChart3,
  LogOut, RefreshCw, Building2, Plus, Pencil, Trash2, X, MapPin
} from "lucide-react";
import "./AdminPages.css";

const API = "https://smart-hostel-backend-4izg.onrender.com/api/rooms";

const emptyForm = {
  roomNumber: "",
  block: "",
  floor: "",
  roomType: "DOUBLE",
  capacity: "2",
  price: "",
  facilities: "",
  status: "AVAILABLE"
};

function ManageRooms() {
  const navigate = useNavigate();
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingRoom, setEditingRoom] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const getConfig = () => ({
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`
    }
  });

  const fetchRooms = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await axios.get(API, getConfig());
      setRooms(response.data.rooms || []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load rooms.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  const openAddForm = () => {
    setEditingRoom(null);
    setForm(emptyForm);
    setError("");
    setShowForm(true);
  };

  const openEditForm = (room) => {
    setEditingRoom(room);
    setForm({
      roomNumber: room.roomNumber || "",
      block: room.block || "",
      floor: room.floor ?? "",
      roomType: room.roomType || "DOUBLE",
      capacity: String(room.capacity ?? 2),
      price: String(room.price ?? ""),
      facilities: Array.isArray(room.facilities)
        ? room.facilities.join(", ")
        : "",
      status: room.status || "AVAILABLE"
    });
    setError("");
    setShowForm(true);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const roomData = {
      roomNumber: form.roomNumber.trim().toUpperCase(),
      block: form.block.trim(),
      floor: Number(form.floor),
      roomType: form.roomType,
      capacity: Number(form.capacity),
      price: Number(form.price),
      facilities: form.facilities.split(",").map(x => x.trim()).filter(Boolean),
      status: form.status
    };

    if (
      !roomData.roomNumber ||
      !roomData.block ||
      form.floor === "" ||
      form.price === "" ||
      roomData.capacity < 1 ||
      roomData.price < 0
    ) {
      setError("Please enter valid room information.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      if (editingRoom) {
        await axios.put(`${API}/${editingRoom._id}`, roomData, getConfig());
      } else {
        await axios.post(API, roomData, getConfig());
      }

      setShowForm(false);
      setEditingRoom(null);
      setForm(emptyForm);
      await fetchRooms();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save room information.");
    } finally {
      setSaving(false);
    }
  };

  const deleteRoom = async (room) => {
    if (!window.confirm(`Are you sure you want to delete Room ${room.roomNumber}?`)) {
      return;
    }

    try {
      setError("");
      await axios.delete(`${API}/${room._id}`, getConfig());
      await fetchRooms();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete this room.");
    }
  };

  const menuItems = [
    [LayoutDashboard, "Dashboard", "/admin"],
    [BedDouble, "Manage Rooms", "/admin/rooms"],
    [Users, "Manage Students", "/admin/students"],
    [ClipboardList, "Manage Bookings", "/admin/bookings"],
    [BarChart3, "Reports", "/admin/reports"]
  ];

  const availableRooms = rooms.filter(
    room => room.status === "AVAILABLE" && room.occupied < room.capacity
  ).length;

  return (
    <div className="modern-admin">
      <aside className="modern-sidebar">
        <div className="modern-brand">
          <div className="brand-logo"><Building2 size={23} /></div>
          <h2>Smart Hostel</h2>
        </div>

        <p className="sidebar-heading">MAIN MENU</p>

        <nav className="modern-nav">
          {menuItems.map(([Icon, title, path]) => (
            <button
              key={path}
              className={`modern-nav-link ${path === "/admin/rooms" ? "active" : ""}`}
              onClick={() => navigate(path)}
            >
              <Icon size={19} />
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
              <small>Admin</small>
            </div>
          </div>
          <button className="modern-logout" onClick={logout}>
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      <main className="modern-main">
        <header className="modern-topbar">
          <div>
            <p className="page-eyebrow">ADMINISTRATION</p>
            <h1 className="topbar-title">Manage Rooms</h1>
            <p className="page-subtitle">
              Manage hostel room information and availability.
            </p>
          </div>
          <button className="modern-refresh" onClick={fetchRooms}>
            <RefreshCw size={16} /> Refresh
          </button>
        </header>

        {error && <div className="admin-error">{error}</div>}

        <section className="admin-hero">
          <div>
            <p className="hero-eyebrow">ROOM MANAGEMENT</p>
            <h2>Hostel Room Information</h2>
            <p>Add, update and manage room availability from one place.</p>
          </div>
          <Building2 size={52} />
        </section>

        <section className="admin-stats-grid">
          <div className="admin-stat-card">
            <div className="stat-icon stat-blue"><BedDouble size={22} /></div>
            <div><p>Total Rooms</p><h3>{loading ? "—" : rooms.length}</h3></div>
          </div>
          <div className="admin-stat-card">
            <div className="stat-icon stat-green"><Building2 size={22} /></div>
            <div><p>Available Rooms</p><h3>{loading ? "—" : availableRooms}</h3></div>
          </div>
        </section>

        <section className="admin-card">
          <div className="admin-toolbar">
            <div>
              <h2>Room Listings</h2>
              <p className="section-description">
                Total registered rooms: {rooms.length}
              </p>
            </div>
            <button className="admin-btn" onClick={openAddForm}>
              <Plus size={17} /> Add Room
            </button>
          </div>

          {loading ? (
            <div className="admin-loading">Loading room information...</div>
          ) : rooms.length === 0 ? (
            <div className="empty-state">
              <BedDouble size={40} />
              <h3>No rooms found</h3>
              <p>Add a room to get started.</p>
            </div>
          ) : (
            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Room</th>
                    <th>Location</th>
                    <th>Type</th>
                    <th>Capacity</th>
                    <th>Occupied</th>
                    <th>Price / Month</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {rooms.map(room => {
                    const available =
                      room.status === "AVAILABLE" &&
                      Number(room.occupied || 0) < Number(room.capacity || 0);

                    return (
                      <tr key={room._id}>
                        <td>{room.roomNumber}</td>
                        <td>
                          <span className="room-location">
                            <MapPin size={14} />
                            Block {room.block}, Floor {room.floor}
                          </span>
                        </td>
                        <td>{room.roomType}</td>
                        <td>{room.capacity}</td>
                        <td>{room.occupied ?? 0}</td>
                        <td>₹ {Number(room.price).toLocaleString("en-IN")}</td>
                        <td>
                          <span className={`status-badge ${available ? "available" : "maintenance"}`}>
                            {available ? "AVAILABLE" : "NOT AVAILABLE"}
                          </span>
                        </td>
                        <td>
                          <div className="action-buttons">
                            <button
                              className="edit-btn"
                              title="Edit Room"
                              onClick={() => openEditForm(room)}
                            >
                              <Pencil size={15} />
                            </button>
                            <button
                              className="delete-btn"
                              title="Delete Room"
                              onClick={() => deleteRoom(room)}
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <footer className="admin-footer">
          © 2026 Smart Hostel Room Allocation Portal
        </footer>
      </main>

      {showForm && (
        <div className="admin-modal-overlay">
          <div className="admin-modal">
            <div className="modal-heading">
              <div>
                <p className="page-eyebrow">ROOM DETAILS</p>
                <h2>{editingRoom ? "Edit Room" : "Add New Room"}</h2>
              </div>
              <button className="modal-close" onClick={() => setShowForm(false)}>
                <X size={19} />
              </button>
            </div>

            <form className="admin-form" onSubmit={handleSubmit}>
              <label>
                Room Number
                <input
                  name="roomNumber"
                  value={form.roomNumber}
                  onChange={handleChange}
                  placeholder="Example: A101"
                  required
                />
              </label>

              <div className="form-grid">
                <label>
                  Block
                  <input name="block" value={form.block} onChange={handleChange} required />
                </label>
                <label>
                  Floor
                  <input
                    type="number"
                    min="0"
                    name="floor"
                    value={form.floor}
                    onChange={handleChange}
                    required
                  />
                </label>
              </div>

              <div className="form-grid">
                <label>
                  Room Type
                  <select name="roomType" value={form.roomType} onChange={handleChange}>
                    <option value="SINGLE">Single</option>
                    <option value="DOUBLE">Double</option>
                    <option value="TRIPLE">Triple</option>
                  </select>
                </label>
                <label>
                  Capacity
                  <input
                    type="number"
                    min="1"
                    name="capacity"
                    value={form.capacity}
                    onChange={handleChange}
                    required
                  />
                </label>
              </div>

              <label>
                Monthly Price (₹)
                <input
                  type="number"
                  min="0"
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  required
                />
              </label>

              <label>
                Facilities (comma separated)
                <input
                  name="facilities"
                  value={form.facilities}
                  onChange={handleChange}
                  placeholder="Wi-Fi, Fan, Attached Bathroom"
                />
              </label>

              <label>
                Status
                <select name="status" value={form.status} onChange={handleChange}>
                  <option value="AVAILABLE">Available</option>
                  <option value="OCCUPIED">Occupied</option>
                  <option value="MAINTENANCE">Maintenance</option>
                </select>
              </label>

              {error && <div className="admin-error">{error}</div>}

              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="admin-btn" disabled={saving}>
                  {saving ? "Saving..." : editingRoom ? "Update Room" : "Save Room"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default ManageRooms;
