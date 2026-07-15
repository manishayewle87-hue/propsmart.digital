"use client";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer style={{
      background: "#050810",
      borderTop: "1px solid rgba(212,185,106,0.12)",
      padding: "4rem 2rem 2rem",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Top row */}
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: "3rem", marginBottom: "3rem" }}>
          {/* Brand */}
          <div>
            <div style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "1.8rem",
              fontWeight: 700,
              background: "linear-gradient(135deg,#d4b96a,#f5e1a4)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              marginBottom: "1rem",
              letterSpacing: "0.05em",
            }}>
              PROPSMART
            </div>
            <p style={{ color: "rgba(201,209,232,0.6)", fontSize: "0.85rem", lineHeight: 1.6, maxWidth: 300 }}>
              The top real estate mandate company in Pune. We drive mandated sales outcomes for the country's most ambitious developers across the Pune real estate market with zero sub-brokering.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", marginTop: "1.5rem" }}>
              {["in", "tw", "ig"].map(s => (
                <motion.a
                  key={s}
                  href="#"
                  whileHover={{ scale: 1.1, borderColor: "#d4b96a" }}
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: "50%",
                    border: "1px solid rgba(212,185,106,0.25)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "rgba(201,209,232,0.5)",
                    textDecoration: "none",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    transition: "color 0.2s",
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = "#d4b96a")}
                  onMouseLeave={e => (e.currentTarget.style.color = "rgba(201,209,232,0.5)")}
                >
                  {s.toUpperCase()}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            {
              heading: "Company",
              links: ["About Us", "Leadership", "Careers", "Press"],
            },
            {
              heading: "Services",
              links: ["Property Valuation", "Marketing", "Mandate Model", "Analytics"],
            },
            {
              heading: "Connect",
              links: ["Contact Us", "Partner With Us", "Investor Relations", "Legal"],
            },
          ].map(col => (
            <div key={col.heading}>
              <h4 style={{ color: "#d4b96a", fontSize: "0.78rem", letterSpacing: "0.14em", fontWeight: 600, marginBottom: "1.2rem" }}>
                {col.heading.toUpperCase()}
              </h4>
              <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "0.7rem" }}>
                {col.links.map(link => (
                  <li key={link}>
                    <a
                      href="#"
                      style={{ color: "rgba(201,209,232,0.55)", textDecoration: "none", fontSize: "0.88rem", transition: "color 0.2s" }}
                      onMouseEnter={e => (e.currentTarget.style.color = "#d4b96a")}
                      onMouseLeave={e => (e.currentTarget.style.color = "rgba(201,209,232,0.55)")}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div style={{ borderTop: "1px solid rgba(212,185,106,0.1)", paddingTop: "1.75rem", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem" }}>
          <p style={{ color: "rgba(201,209,232,0.35)", fontSize: "0.82rem" }}>
            © {new Date().getFullYear()} PROPSMART Real Estate Mandate. All rights reserved.
          </p>
          <p style={{ color: "rgba(201,209,232,0.35)", fontSize: "0.82rem" }}>
            RERA Compliant · ISO 9001:2015 Certified
          </p>
        </div>
      </div>
    </footer>
  );
}
