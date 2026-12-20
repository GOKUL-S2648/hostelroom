import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  ArrowLeft, Send, RefreshCw, LifeBuoy, Clock3,
  CheckCircle2, MessageCircle, AlertCircle
} from "lucide-react";
import "./StudentSupport.css";

const API = "https://smart-hostel-backend-4izg.onrender.com/api/support";

function StudentSupport() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [form, setForm] = useState({
    category: "OTHER",
    subject: "",
    description: ""
  });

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
      const response = await axios.get(`${API}/my`, config);
      setTickets(response.data.tickets || []);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load your support requests.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user.role && user.role !== "STUDENT") {
      navigate("/admin", { replace: true });
      return;
    }
    fetchTickets();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");

    try {
      setSubmitting(true);
      await axios.post(API, {
        category: form.category,
        subject: form.subject.trim(),
        description: form.description.trim()
      }, config);

      setSuccess("Your support request has been submitted successfully.");
      setForm({ category: "OTHER", subject: "", description: "" });
      await fetchTickets();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to submit your request.");
    } finally {
      setSubmitting(false);
    }
  };

  const statusIcon = (status) => {
    if (status === "RESOLVED") return <CheckCircle2 size={15} />;
    if (status === "IN_PROGRESS") return <MessageCircle size={15} />;
    return <Clock3 size={15} />;
  };

  const formatDate = (date) => new Date(date).toLocaleString();

  return (
    <div className="support-page student-support-page">
      <header className="support-topbar">
        <button className="support-back-button" onClick={() => navigate("/student")}>
          <ArrowLeft size={17} /> Dashboard
        </button>
        <div className="support-user">
          <span className="support-avatar">{(user.name || "S").charAt(0).toUpperCase()}</span>
          <span>{user.name || "Student"}</span>
        </div>
      </header>

      <main className="support-container">
        <section className="support-heading">
          <div className="support-heading-icon"><LifeBuoy size={25} /></div>
          <div>
            <span className="support-eyebrow">STUDENT SERVICES</span>
            <h1>Support Desk</h1>
            <p>Raise a concern and follow its progress. The hostel administrator will respond here.</p>
          </div>
        </section>

        {error && <div className="support-alert support-alert-error"><AlertCircle size={17} />{error}</div>}
        {success && <div className="support-alert support-alert-success"><CheckCircle2 size={17} />{success}</div>}

        <section className="support-content-grid">
          <form className="support-panel support-form" onSubmit={handleSubmit}>
            <div className="support-panel-heading">
              <div>
                <span className="support-eyebrow">NEW REQUEST</span>
                <h2>How can we help?</h2>
              </div>
              <Send size={21} />
            </div>

            <label htmlFor="support-category">Category</label>
            <select id="support-category" name="category" value={form.category} onChange={handleChange} required>
              <option value="ROOM">Room</option>
              <option value="BOOKING">Booking</option>
              <option value="FACILITIES">Facilities</option>
              <option value="PAYMENT">Payment</option>
              <option value="OTHER">Other</option>
            </select>

            <label htmlFor="support-subject">Subject</label>
            <input
              id="support-subject"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="Briefly describe your issue"
              minLength={3}
              maxLength={120}
              required
            />

            <label htmlFor="support-description">Description</label>
            <textarea
              id="support-description"
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Explain the issue in detail (at least 10 characters)"
              minLength={10}
              maxLength={2000}
              rows={6}
              required
            />

            <div className="support-character-count">{form.description.length}/2000 characters</div>
            <button className="support-submit-button" type="submit" disabled={submitting}>
              {submitting ? "Submitting..." : "Submit Support Request"}
              {!submitting && <Send size={16} />}
            </button>
          </form>

          <section className="support-panel support-ticket-panel">
            <div className="support-panel-heading">
              <div>
                <span className="support-eyebrow">YOUR REQUESTS</span>
                <h2>Ticket History</h2>
              </div>
              <button className="support-refresh-button" onClick={fetchTickets} disabled={loading} aria-label="Refresh tickets">
                <RefreshCw size={17} />
              </button>
            </div>

            {loading ? (
              <div className="support-empty-state">Loading your requests...</div>
            ) : tickets.length === 0 ? (
              <div className="support-empty-state">
                <LifeBuoy size={32} />
                <strong>No support requests yet</strong>
                <span>Your submitted queries will appear here.</span>
              </div>
            ) : (
              <div className="support-ticket-list">
                {tickets.map((ticket) => (
                  <article className="support-ticket-card" key={ticket._id}>
                    <div className="support-ticket-card-top">
                      <span className="support-category">{ticket.category}</span>
                      <span className={`support-status status-${ticket.status?.toLowerCase()}`}>
                        {statusIcon(ticket.status)} {ticket.status?.replace("_", " ")}
                      </span>
                    </div>
                    <h3>{ticket.subject}</h3>
                    <p className="support-ticket-description">{ticket.description}</p>
                    <span className="support-date">Submitted: {formatDate(ticket.createdAt)}</span>
                    {ticket.adminReply && (
                      <div className="support-admin-reply">
                        <strong><MessageCircle size={15} /> Administrator reply</strong>
                        <p>{ticket.adminReply}</p>
                        {ticket.repliedAt && <span>{formatDate(ticket.repliedAt)}</span>}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            )}
          </section>
        </section>
      </main>
    </div>
  );
}

export default StudentSupport;
