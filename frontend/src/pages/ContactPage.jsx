import { useState } from "react";
import { sendMessage } from "../services/messageService";
import { useAuth } from "../context/AuthContext";
import "../styles/infopage.css";

const ContactPage = () => {
  const { user } = useAuth();

  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.message.trim()) { setError("Please enter a message."); return; }

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      // If the user is logged in, send via the message API so admin can reply.
      // If not logged in, still try — the backend will return 401 and we show a helpful note.
      const subject = form.subject.trim() || "Contact Form";
      const text = `From: ${form.name || user?.fullName || "Guest"} <${form.email || user?.email || ""}>\n\n${form.message.trim()}`;

      await sendMessage(text, subject);

      setSuccess("Message sent! Our team will get back to you within 24 hours.");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      if (err.response?.status === 401) {
        setError("Please sign in to send a message, or email us directly at gadisaasefa03@gmail.com.");
      } else {
        setError(err.response?.data?.message || "Failed to send message. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="info-page">
      <div className="info-container">
        <h1>Contact Us</h1>
        <p className="info-lead">We're here to help. Reach out through any of the channels below.</p>

        <div className="contact-grid">
          <div className="contact-card">
            <div className="contact-icon">📞</div>
            <h3>Phone</h3>
            <p>Tel: 0902381111 | 0903439943</p>
            <p className="contact-note">Mon–Sat, 9am–6pm EAT</p>
          </div>
          <div className="contact-card">
            <div className="contact-icon">✉️</div>
            <h3>Email</h3>
            <p>gadisaasefa03@gmail.com</p>
            <p className="contact-note">We respond within 24 hours</p>
          </div>
          <div className="contact-card">
            <div className="contact-icon">📍</div>
            <h3>Location</h3>
            <p>Lebu, Addis Ababa</p>
            <p className="contact-note">Ethiopia</p>
          </div>
        </div>

        <div className="info-section">
          <h2>Send a Message</h2>

          {success && (
            <div style={{
              padding: "12px 16px", borderRadius: 8, background: "#DCFCE7",
              color: "#166534", marginBottom: 16, fontSize: 14, fontWeight: 500,
            }}>
              {success}
            </div>
          )}

          {error && (
            <div style={{
              padding: "12px 16px", borderRadius: 8, background: "#FEE2E2",
              color: "#991B1B", marginBottom: 16, fontSize: 14, fontWeight: 500,
            }}>
              {error}
            </div>
          )}

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Your Name</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder={user?.fullName || "Abebe Merga"}
                  required
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder={user?.email || "abebe@example.com"}
                  required
                />
              </div>
            </div>
            <div className="form-group">
              <label>Subject</label>
              <input
                type="text"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="Order inquiry, product question..."
              />
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea
                name="message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell us how we can help you..."
                required
              />
            </div>
            <button type="submit" className="info-btn" disabled={loading}>
              {loading ? "Sending…" : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
