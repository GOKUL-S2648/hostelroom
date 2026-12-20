import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  ArrowLeft, RefreshCw, LifeBuoy, Search, MessageCircle,
  CheckCircle2, Clock3, AlertCircle, Send
} from "lucide-react";
import "./AdminSupport.css";

const API = "https://smart-hostel-backend-4izg.onrender.com/api/support";

function AdminSupport() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("ALL");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [reply, setReply] = useState("");
  const [status, setStatus] = useState("PENDING");
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");

  const token = localStorage.getItem("token");
  const config = { headers: { Authorization: `Bearer ${token}` } };

  const fetchTickets = async () => {
    try {
      setLoading(true);
      setError("");
      if (!token) {
        navigate("/login", { replace: true });
        return;
      }
      const response = await axios.get(API, config);
      setTickets(response.data.tickets || []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load support tickets.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user.role !== "ADMIN") {
      navigate("/student", { replace: true });
      return;
    }
    fetchTickets();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const openTicket = (ticket) => {
    setSelected(ticket);
    setReply(ticket.adminReply || "");
    setStatus(ticket.status || "PENDING");
    setNotice("");
  };

  const saveTicket = async (event) => {
    event.preventDefault();
    if (!selected) return;
    try {
      setSaving(true);
      setError("");
      setNotice("");
      const response = await axios.put(`${API}/${selected._id}`, {
        adminReply: reply,
        status
      }, config);
      const updated = response.data.ticket;
      setTickets((current) => current.map((ticket) =>
        ticket._id === updated._id ? updated : ticket
      ));
      setSelected(updated);
      setNotice("Ticket updated successfully.");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update this ticket.");
    } finally {
      setSaving(false);
    }
  };

  const filteredTickets = tickets.filter((ticket) => {
    const matchesStatus = filter === "ALL" || ticket.status === filter;
    const studentName = ticket.student?.name || "";
    const registerNumber = ticket.student?.registerNumber || "";
    const matchesSearch = `${ticket.subject} ${studentName} ${registerNumber} ${ticket.category}`
      .toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const formatDate = (date) => new Date(date).toLocaleString();

  return (
    <div className="admin-support-page">
      <header className="admin-support-topbar">
        <button onClick={() => navigate("/admin")}><ArrowLeft size={17} /> Dashboard</button>
        <div className="admin-support-user">
          <span className="admin-support-avatar">{(user.name || "A").charAt(0).toUpperCase()}</span>
          <span>{user.name || "Administrator"}</span>
        </div>
      </header>

      <main className="admin-support-container">
        <section className="admin-support-heading">
          <div className="admin-support-heading-icon"><LifeBuoy size={26} /></div>
          <div>
            <span>HOSTEL MANAGEMENT</span>
            <h1>Support Desk</h1>
            <p>Review student queries, send replies and manage ticket progress.</p>
          </div>
        </section>

        {error && <div className="admin-support-alert error"><AlertCircle size={17} />{error}</div>}
        {notice && <div className="admin-support-alert success"><CheckCircle2 size={17} />{notice}</div>}

        <section className="admin-support-stats">
          <div><span>Total Requests</span><strong>{tickets.length}</strong></div>
          <div><span>Pending</span><strong>{tickets.filter(t => t.status === "PENDING").length}</strong></div>
          <div><span>In Progress</span><strong>{tickets.filter(t => t.status === "IN_PROGRESS").length}</strong></div>
          <div><span>Resolved</span><strong>{tickets.filter(t => t.status === "RESOLVED").length}</strong></div>
        </section>

        <section className="admin-support-workspace">
          <div className="admin-support-list-panel">
            <div className="admin-support-list-heading">
              <div>
                <span className="admin-support-eyebrow">STUDENT QUERIES</span>
                <h2>All Requests</h2>
              </div>
              <button className="admin-support-refresh" onClick={fetchTickets} disabled={loading} aria-label="Refresh tickets">
                <RefreshCw size={17} />
              </button>
            </div>

            <div className="admin-support-search">
              <Search size={16} />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search student or subject" />
            </div>

            <div className="admin-support-filters">
              {["ALL", "PENDING", "IN_PROGRESS", "RESOLVED"].map((item) => (
                <button key={item} className={filter === item ? "active" : ""} onClick={() => setFilter(item)}>
                  {item === "ALL" ? "All" : item.replace("_", " ")}
                </button>
              ))}
            </div>

            {loading ? (
              <div className="admin-support-empty">Loading support requests...</div>
            ) : filteredTickets.length === 0 ? (
              <div className="admin-support-empty"><LifeBuoy size={30} /><strong>No matching requests</strong></div>
            ) : (
              <div className="admin-support-ticket-list">
                {filteredTickets.map((ticket) => (
                  <button
                    className={`admin-support-ticket ${selected?._id === ticket._id ? "selected" : ""}`}
                    key={ticket._id}
                    onClick={() => openTicket(ticket)}
                  >
                    <div className="admin-support-ticket-top">
                      <span>{ticket.category}</span>
                      <small className={`admin-status status-${ticket.status?.toLowerCase()}`}>
                        {ticket.status?.replace("_", " ")}
                      </small>
                    </div>
                    <strong>{ticket.subject}</strong>
                    <span className="admin-support-student">{ticket.student?.name || "Student"} · {ticket.student?.registerNumber || "Register number unavailable"}</span>
                    <small className="admin-support-date">{formatDate(ticket.createdAt)}</small>
                  </button>
                ))}
              </div>
            )}
          </div>

          <section className="admin-support-detail-panel">
            {!selected ? (
              <div className="admin-support-select-empty">
                <MessageCircle size={38} />
                <h3>Select a support request</h3>
                <p>Choose a ticket from the list to view its details and respond.</p>
              </div>
            ) : (
              <>
                <div className="admin-support-detail-heading">
                  <div>
                    <span className="admin-support-eyebrow">REQUEST DETAILS</span>
                    <h2>{selected.subject}</h2>
                  </div>
                  <span className={`admin-status status-${selected.status?.toLowerCase()}`}>
                    {selected.status?.replace("_", " ")}
                  </span>
                </div>

                <div className="admin-support-student-info">
                  <div><span>Student</span><strong>{selected.student?.name || "Student"}</strong></div>
                  <div><span>Register Number</span><strong>{selected.student?.registerNumber || "Not available"}</strong></div>
                  <div><span>Email</span><strong>{selected.student?.email || "Not available"}</strong></div>
                  <div><span>Category</span><strong>{selected.category}</strong></div>
                  <div><span>Submitted</span><strong>{formatDate(selected.createdAt)}</strong></div>
                </div>

                <div className="admin-support-description">
                  <span>STUDENT DESCRIPTION</span>
                  <p>{selected.description}</p>
                </div>

                <form className="admin-support-reply-form" onSubmit={saveTicket}>
                  <label htmlFor="ticket-status">Update Status</label>
                  <select id="ticket-status" value={status} onChange={(e) => setStatus(e.target.value)}>
                    <option value="PENDING">Pending</option>
                    <option value="IN_PROGRESS">In Progress</option>
                    <option value="RESOLVED">Resolved</option>
                  </select>

                  <label htmlFor="admin-reply">Reply to Student</label>
                  <textarea
                    id="admin-reply"
                    value={reply}
                    onChange={(e) => setReply(e.target.value)}
                    rows={5}
                    maxLength={2000}
                    placeholder="Write your response to the student..."
                  />
                  <div className="admin-support-reply-footer">
                    <small>{reply.length}/2000 characters</small>
                    <button type="submit" disabled={saving}>
                      {saving ? "Saving..." : "Save Response"}
                      {!saving && <Send size={15} />}
                    </button>
                  </div>
                </form>
              </>
            )}
          </section>
        </section>
      </main>
    </div>
  );
}

export default AdminSupport;
