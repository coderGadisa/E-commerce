import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaPhone, FaEnvelope, FaMapMarkerAlt,
  FaClock, FaFacebook, FaInstagram,
  FaTelegram, FaTwitter, FaPaperPlane,
} from "react-icons/fa";
import { sendMessage } from "../services/messageService";
import { useAuth } from "../context/AuthContext";
import "../styles/contact.css";

/* ── Contact info cards ── */
const CONTACT_CARDS = [
  {
    icon: <FaPhone />,
    color: "#1A56DB",
    bg: "#EBF5FF",
    title: "Call Us",
    lines: ["0921117483"],
    note: "Mon–Sat, 9am–6pm EAT",
  },
  {
    icon: <FaEnvelope />,
    color: "#057A55",
    bg: "#DEFCE8",
    title: "Email Us",
    lines: ["gadisaasefa03@gmail.com"],
    note: "We respond within 24 hours",
  },
  {
    icon: <FaMapMarkerAlt />,
    color: "#FF5A1F",
    bg: "#FFF1F2",
    title: "Visit Us",
    lines: ["Addis Ababa, Ethiopia"],
    note: "Come say hello at our office",
  },
  {
    icon: <FaClock />,
    color: "#7C3AED",
    bg: "#F5F3FF",
    title: "Working Hours",
    lines: ["Mon – Fri: 9am – 6pm", "Sat: 10am – 4pm"],
    note: "Sunday: Closed",
  },
];

/* ── Social links ── */
const SOCIALS = [
  { icon: <FaFacebook />, label: "Facebook", href: "https://www.facebook.com/oictsolutions", color: "#1877F2" },
  { icon: <FaInstagram />, label: "Instagram", href: "https://www.instagram.com/oictsolutions", color: "#E1306C" },
  { icon: <FaTelegram />, label: "Telegram", href: "https://t.me/oictsolutions", color: "#0088CC" },
  { icon: <FaTwitter />, label: "Twitter", href: "https://twitter.com/oictsolutions", color: "#1DA1F2" },
];

const ContactPage = () => {
  const { user } = useAuth();

  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (success) setSuccess("");
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.message.trim()) { setError("Please enter a message."); return; }

    try {
      setLoading(true);
      const subject = form.subject.trim() || "Contact Form";
      const text = `From: ${form.name || user?.fullName || "Guest"} <${form.email || user?.email || ""}>\n\n${form.message.trim()}`;
      await sendMessage(text, subject);
      setSuccess("Message sent! Our team will get back to you within 24 hours. ✅");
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
    <div className="contact-page">

      {/* ── Hero ── */}
      <div className="contact-hero">
        <div className="contact-hero-inner">
          <span className="contact-hero-pill">📬 Get in Touch</span>
          <h1>Contact Us</h1>
          <p>
            Have a question, feedback, or need support? We'd love to hear from you.
            Our team is ready to help you with anything.
          </p>
          <div className="contact-hero-links">
            <a href="tel:0921117483" className="contact-hero-link">
              <FaPhone /> 0921117483
            </a>
            <a href="mailto:gadisaasefa03@gmail.com" className="contact-hero-link">
              <FaEnvelope /> gadisaasefa03@gmail.com
            </a>
          </div>
        </div>
      </div>

      <div className="contact-body">

        {/* ── Info cards ── */}
        <div className="contact-cards-row">
          {CONTACT_CARDS.map((card) => (
            <div key={card.title} className="contact-info-card">
              <div className="contact-info-icon" style={{ background: card.bg, color: card.color }}>
                {card.icon}
              </div>
              <h3>{card.title}</h3>
              {card.lines.map((line) => (
                <p key={line} className="contact-info-line">{line}</p>
              ))}
              <span className="contact-info-note">{card.note}</span>
            </div>
          ))}
        </div>

        {/* ── Main two-column layout ── */}
        <div className="contact-main-grid">

          {/* Left — form */}
          <div className="contact-form-col">
            <div className="contact-form-card">
              <div className="contact-form-header">
                <FaPaperPlane className="contact-form-header-icon" />
                <div>
                  <h2>Send a Message</h2>
                  <p>Fill in the form and we'll get back to you within 24 hours.</p>
                </div>
              </div>

              {success && (
                <div className="contact-alert contact-alert--success">{success}</div>
              )}
              {error && (
                <div className="contact-alert contact-alert--error">{error}</div>
              )}

              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="contact-form-row">
                  <div className="contact-form-group">
                    <label htmlFor="name">Your Name</label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder={user?.fullName || "Abebe Merga"}
                      required
                    />
                  </div>
                  <div className="contact-form-group">
                    <label htmlFor="cemail">Email Address</label>
                    <input
                      id="cemail"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder={user?.email || "abebe@example.com"}
                      required
                    />
                  </div>
                </div>
                <div className="contact-form-group">
                  <label htmlFor="subject">Subject</label>
                  <input
                    id="subject"
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Order inquiry, product question, feedback…"
                  />
                </div>
                <div className="contact-form-group">
                  <label htmlFor="message">Your Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us how we can help you…"
                    required
                  />
                </div>
                <button type="submit" className="contact-submit-btn" disabled={loading}>
                  {loading ? (
                    <><span className="contact-spinner" /> Sending…</>
                  ) : (
                    <><FaPaperPlane /> Send Message</>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Right — extra info */}
          <div className="contact-side-col">

            {/* Map placeholder */}
            <div className="contact-map-card">
              <div className="contact-map-placeholder">
                <FaMapMarkerAlt className="contact-map-pin" />
                <p>Addis Ababa, Ethiopia</p>
                <a
                  href="https://www.google.com/maps/search/Addis+Ababa+Ethiopia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-map-link"
                >
                  Open in Google Maps →
                </a>
              </div>
            </div>

            {/* Social media */}
            <div className="contact-social-card">
              <h3>Follow Us</h3>
              <p>Stay connected and get the latest updates from OICT_TechStore.</p>
              <div className="contact-socials">
                {SOCIALS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-social-btn"
                    style={{ "--social-color": s.color }}
                    aria-label={s.label}
                  >
                    {s.icon}
                    <span>{s.label}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* FAQ link */}
            <div className="contact-faq-card">
              <span className="contact-faq-emoji">💡</span>
              <div>
                <h3>Find Quick Answers</h3>
                <p>Check our FAQ page for instant answers to common questions.</p>
                <Link to="/faq" className="contact-faq-link">Visit FAQ →</Link>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
