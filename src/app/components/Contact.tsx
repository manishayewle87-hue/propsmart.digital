"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { EnvelopeIcon, PhoneIcon, MapPinIcon } from "@heroicons/react/24/outline";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", projectType: "", requirements: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      
      if (response.ok) {
        setSent(true);
      } else {
        const data = await response.json();
        setErrorMsg(data.error || "Something went wrong.");
      }
    } catch (err) {
      setErrorMsg("Network error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(212,185,106,0.2)",
    borderRadius: "0.6rem",
    color: "#fff",
    padding: "0.85rem 1.1rem",
    width: "100%",
    fontFamily: "'Inter', sans-serif",
    fontSize: "0.93rem",
    outline: "none",
    transition: "border-color 0.3s",
  };

  return (
    <section
      id="contact"
      style={{
        background: "linear-gradient(180deg, #050810 0%, #0a0f2c 100%)",
        padding: "clamp(60px, 10vw, 120px) clamp(1.25rem, 4vw, 2rem)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Gold orb */}
      <div style={{
        position: "absolute",
        top: "10%",
        left: "-5%",
        width: 500,
        height: 500,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(212,185,106,0.07) 0%, transparent 70%)",
        filter: "blur(60px)",
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ textAlign: "center", marginBottom: "4rem" }}
        >
          <span style={{ fontSize: "0.78rem", letterSpacing: "0.18em", color: "#d4b96a", fontWeight: 600, display: "block", marginBottom: "1rem" }}>
            LET'S WORK TOGETHER
          </span>
          <h2 style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            fontWeight: 700,
            color: "#fff",
            marginBottom: "1.2rem",
            lineHeight: 1.15,
          }}>
            Start Your <br />
            <span style={{
              background: "linear-gradient(135deg,#d4b96a,#f5e1a4)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>Sales Mandate Today</span>
          </h2>
          <p style={{ color: "rgba(201,209,232,0.65)", fontSize: "1.05rem", maxWidth: 560, margin: "0 auto", lineHeight: 1.7 }}>
            Talk to our senior team. No obligations. Just a strategic conversation about how PROPSMART can transform your project's sales outcomes.
          </p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 350px), 1fr))", gap: "3rem", alignItems: "start" }}>
          {/* Left info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(212,185,106,0.15)",
              borderRadius: "1.25rem",
              padding: "2.5rem",
              marginBottom: "1.5rem",
            }}>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.3rem", color: "#fff", marginBottom: "1.75rem" }}>
                Contact Details
              </h3>
              {[
                { icon: PhoneIcon, label: "+91 98765 43210", sub: "Mon–Sat, 9AM–7PM" },
                { icon: EnvelopeIcon, label: "mandate@propsmart.in", sub: "We respond within 4 hours" },
                { icon: MapPinIcon, label: "BKC, Mumbai – 400051", sub: "Head Office" },
              ].map(({ icon: Icon, label, sub }) => (
                <div key={label} style={{ display: "flex", gap: "1rem", marginBottom: "1.5rem", alignItems: "flex-start" }}>
                  <div style={{
                    width: 42,
                    height: 42,
                    borderRadius: "0.65rem",
                    background: "rgba(212,185,106,0.1)",
                    border: "1px solid rgba(212,185,106,0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}>
                    <Icon style={{ width: 20, height: 20, color: "#d4b96a" }} />
                  </div>
                  <div>
                    <div style={{ color: "#fff", fontSize: "0.95rem", fontWeight: 500 }}>{label}</div>
                    <div style={{ color: "rgba(201,209,232,0.5)", fontSize: "0.8rem", marginTop: "0.2rem" }}>{sub}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{
              background: "linear-gradient(135deg, rgba(212,185,106,0.1), rgba(212,185,106,0.04))",
              border: "1px solid rgba(212,185,106,0.25)",
              borderRadius: "1.25rem",
              padding: "2rem",
              marginBottom: "1.5rem"
            }}>
              <p style={{ color: "#d4b96a", fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", marginBottom: "0.75rem", fontStyle: "italic" }}>
                "We don't just sell. We mandate excellence."
              </p>
              <p style={{ color: "rgba(201,209,232,0.55)", fontSize: "0.82rem" }}>— PROPSMART Leadership Team</p>
            </div>

            {/* Calendly CTA */}
            <motion.a
              href="https://calendly.com/your-calendly-link"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.08)" }}
              whileTap={{ scale: 0.98 }}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.75rem",
                width: "100%",
                padding: "1.2rem",
                borderRadius: "1.25rem",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(212,185,106,0.2)",
                color: "#fff",
                textDecoration: "none",
                fontSize: "1rem",
                fontWeight: 600,
                fontFamily: "'Inter', sans-serif",
                cursor: "pointer",
                transition: "background-color 0.3s"
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              Schedule a Meeting via Calendly
            </motion.a>
          </motion.div>

          {/* Right form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {sent ? (
              <div style={{
                background: "rgba(212,185,106,0.08)",
                border: "1px solid rgba(212,185,106,0.3)",
                borderRadius: "1.25rem",
                padding: "4rem 2rem",
                textAlign: "center",
              }}>
                <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>✓</div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", color: "#d4b96a", marginBottom: "0.75rem" }}>
                  Message Received!
                </h3>
                <p style={{ color: "rgba(201,209,232,0.7)" }}>Our team will reach out within 4 business hours.</p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(212,185,106,0.14)",
                  borderRadius: "1.25rem",
                  padding: "2.5rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "1.25rem",
                }}
              >
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  <div>
                    <label style={{ color: "rgba(201,209,232,0.6)", fontSize: "0.8rem", letterSpacing: "0.06em", display: "block", marginBottom: "0.4rem" }}>FULL NAME *</label>
                    <input
                      type="text"
                      required
                      placeholder="Rajesh Kumar"
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      style={inputStyle}
                      onFocus={e => (e.currentTarget.style.borderColor = "#d4b96a")}
                      onBlur={e => (e.currentTarget.style.borderColor = "rgba(212,185,106,0.2)")}
                    />
                  </div>
                  <div>
                    <label style={{ color: "rgba(201,209,232,0.6)", fontSize: "0.8rem", letterSpacing: "0.06em", display: "block", marginBottom: "0.4rem" }}>EMAIL *</label>
                    <input
                      type="email"
                      required
                      placeholder="you@company.com"
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      style={inputStyle}
                      onFocus={e => (e.currentTarget.style.borderColor = "#d4b96a")}
                      onBlur={e => (e.currentTarget.style.borderColor = "rgba(212,185,106,0.2)")}
                    />
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  <div>
                    <label style={{ color: "rgba(201,209,232,0.6)", fontSize: "0.8rem", letterSpacing: "0.06em", display: "block", marginBottom: "0.4rem" }}>PHONE</label>
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={e => setForm({ ...form, phone: e.target.value })}
                      style={inputStyle}
                      onFocus={e => (e.currentTarget.style.borderColor = "#d4b96a")}
                      onBlur={e => (e.currentTarget.style.borderColor = "rgba(212,185,106,0.2)")}
                    />
                  </div>
                  <div>
                    <label style={{ color: "rgba(201,209,232,0.6)", fontSize: "0.8rem", letterSpacing: "0.06em", display: "block", marginBottom: "0.4rem" }}>PROJECT TYPE</label>
                    <select
                      value={form.projectType}
                      onChange={e => setForm({ ...form, projectType: e.target.value })}
                      style={{ ...inputStyle, appearance: "none" }}
                    >
                      <option value="">Select an option</option>
                      <option value="Residential">Ultra-Luxury Residential</option>
                      <option value="Commercial">Commercial / IT Park</option>
                      <option value="MixedUse">Mixed-Use Township</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label style={{ color: "rgba(201,209,232,0.6)", fontSize: "0.8rem", letterSpacing: "0.06em", display: "block", marginBottom: "0.4rem" }}>PROJECT REQUIREMENTS</label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about the mandate volume, location, and timeline..."
                    value={form.requirements}
                    onChange={e => setForm({ ...form, requirements: e.target.value })}
                    style={{ ...inputStyle, resize: "vertical" }}
                    onFocus={e => (e.currentTarget.style.borderColor = "#d4b96a")}
                    onBlur={e => (e.currentTarget.style.borderColor = "rgba(212,185,106,0.2)")}
                  />
                </div>

                {errorMsg && (
                  <div style={{ color: "#ef4444", fontSize: "0.9rem", textAlign: "center" }}>
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    background: "linear-gradient(135deg,#d4b96a,#f5e1a4,#d4b96a)",
                    backgroundSize: "200% auto",
                    border: "none",
                    borderRadius: "0.75rem",
                    color: "#0a0f2c",
                    fontWeight: 700,
                    fontSize: "0.95rem",
                    letterSpacing: "0.1em",
                    padding: "1.2rem",
                    cursor: loading ? "not-allowed" : "pointer",
                    boxShadow: "0 0 25px rgba(212,185,106,0.25)",
                    transition: "all 0.4s",
                    marginTop: "0.5rem",
                    opacity: loading ? 0.7 : 1,
                  }}
                >
                  {loading ? "TRANSMITTING..." : "SUBMIT MANDATE INQUIRY →"}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
