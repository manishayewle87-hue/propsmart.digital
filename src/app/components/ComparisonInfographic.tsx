"use client";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { CheckCircleIcon, XCircleIcon } from "@heroicons/react/24/solid";

const rows = [
  { feature: "Dedicated Sales Team",          propsmart: "8–12 members per project",        traditional: "Shared, rotating brokers"     },
  { feature: "Mandate Exclusivity",            propsmart: "100% exclusive — no conflict",    traditional: "Multiple agencies competing"  },
  { feature: "Sub-Brokering",                  propsmart: "Zero — direct quality control",   traditional: "Common, dilutes brand"        },
  { feature: "Technology Platform",            propsmart: "SalesOS™ CRM + analytics",        traditional: "Spreadsheets or basic tools"  },
  { feature: "Real-Time Reporting",            propsmart: "Daily dashboard access",          traditional: "Monthly reports (if any)"     },
  { feature: "Strategic Pricing",              propsmart: "Data-backed market analysis",     traditional: "Ad-hoc, commission-driven"    },
  { feature: "Legal & Documentation",         propsmart: "Integrated in-house support",     traditional: "Buyer manages independently"  },
  { feature: "SLA-Backed Performance",        propsmart: "Guaranteed response times",       traditional: "No formal commitment"         },
];

export default function ComparisonInfographic() {
  const tableRef  = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const bgRef     = useRef<HTMLImageElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Header words reveal
    if (headerRef.current) {
      gsap.from(headerRef.current.querySelectorAll(".ci-word"), {
        y: 55, opacity: 0, skewY: 3, duration: 0.72, stagger: 0.08, ease: "power3.out",
        scrollTrigger: { trigger: headerRef.current, start: "top 82%", once: true },
      });
    }

    // Table rows stagger
    if (tableRef.current) {
      const rows = tableRef.current.querySelectorAll(".comp-row");
      gsap.from(rows, {
        x: -45, opacity: 0,
        duration: 0.75, stagger: 0.08, ease: "power3.out",
        scrollTrigger: { trigger: tableRef.current, start: "top 78%", once: true },
      });
    }

    // Subtle parallax on background
    if (bgRef.current) {
       gsap.to(bgRef.current, {
        yPercent: 15,
        ease: "none",
        scrollTrigger: { trigger: "#comparison", start: "top bottom", end: "bottom top", scrub: true },
      });
    }
  }, []);

  return (
    <section
      id="comparison"
      style={{
        position: "relative",
        padding: "clamp(60px, 10vw, 120px) clamp(1.25rem, 4vw, 2rem)",
        overflow: "hidden",
        background: "#0a0f2c"
      }}
    >
      {/* Parallax Background Tower */}
      <div style={{ position: "absolute", inset: "-15% 0 0 0", zIndex: 0, overflow: "hidden" }}>
        <img ref={bgRef} src="/tower1.jpg" alt="" aria-hidden="true" style={{ width: "100%", height: "115%", objectFit: "cover", objectPosition: "center 20%", opacity: 0.15 }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,rgba(5,8,16,0.98),rgba(10,15,44,0.95))" }} />
      </div>

      <div style={{ position: "relative", zIndex: 10, maxWidth: 1100, margin: "0 auto" }}>
        {/* Header */}
        <div ref={headerRef} style={{ textAlign: "center", marginBottom: "5rem" }}>
          <span style={{ fontSize: "0.78rem", letterSpacing: "0.18em", color: "#d4b96a", fontWeight: 600, display: "block", marginBottom: "1rem" }}>
            THE SOLE SELLING MANDATE ADVANTAGE
          </span>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem,5vw,3.5rem)", fontWeight: 700, color: "#fff", lineHeight: 1.15, marginBottom: "1.2rem" }}>
            {["PROPSMART", "vs."].map(w => (
              <span key={w} className="ci-word" style={{ display: "inline-block", marginRight: "0.35em" }}>{w}</span>
            ))}
            <span className="ci-word" style={{ display: "inline-block", color: "rgba(201,209,232,0.4)" }}>Traditional Broker</span>
          </h2>
          <p style={{ color: "rgba(201,209,232,0.65)", fontSize: "1.05rem", maxWidth: 640, margin: "0 auto", lineHeight: 1.7 }}>
            A sole selling mandate is not a listing. See why India's top developers choose an exclusive property sole selling partner over fragmented brokerage.
          </p>
        </div>

        <div style={{ overflowX: "auto", paddingBottom: "1rem" }}>
          <div style={{ minWidth: 600 }}>
            {/* Column headers */}
            <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr", gap: "1px", marginBottom: "1rem", paddingLeft: "0" }}>
          <div />
          <div style={{ textAlign: "center" }}>
            <motion.div 
               initial={{ opacity: 0, y: 10 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.3 }}
               style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "0.5rem 1.4rem", borderRadius: "2rem", background: "rgba(212,185,106,0.12)", border: "1px solid rgba(212,185,106,0.4)", fontSize: "0.85rem", fontWeight: 700, letterSpacing: "0.1em", color: "#d4b96a", boxShadow: "0 0 15px rgba(212,185,106,0.2)" }}
            >
              <span className="shimmer-heading-gold">✦ PROPSMART</span>
            </motion.div>
          </div>
          <div style={{ textAlign: "center" }}>
             <motion.div 
               initial={{ opacity: 0, y: 10 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.4 }}
               style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "0.5rem 1.4rem", borderRadius: "2rem", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", fontSize: "0.85rem", fontWeight: 600, letterSpacing: "0.08em", color: "rgba(201,209,232,0.4)" }}
            >
              Traditional
            </motion.div>
          </div>
        </div>

        {/* Rows */}
        <div ref={tableRef} style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
          {rows.map((row) => (
            <motion.div
              key={row.feature}
              className="comp-row"
              whileHover={{ scale: 1.01, backgroundColor: "rgba(212,185,106,0.06)", zIndex: 2, boxShadow: "0 10px 30px rgba(0,0,0,0.3)" }}
              style={{
                display: "grid",
                gridTemplateColumns: "1.4fr 1fr 1fr",
                gap: "1px",
                borderBottom: "1px solid rgba(212,185,106,0.06)",
                transition: "background 0.3s, border-color 0.3s",
                borderRadius: "0.6rem",
                position: "relative",
              }}
            >
              {/* Feature name */}
              <div style={{ padding: "1.2rem 1.25rem 1.2rem 0", display: "flex", alignItems: "center" }}>
                <span style={{ color: "rgba(201,209,232,0.9)", fontSize: "0.95rem", fontWeight: 500 }}>{row.feature}</span>
              </div>

              {/* PROPSMART column */}
              <div style={{ padding: "1.2rem 1rem", display: "flex", alignItems: "center", gap: "0.75rem", background: "rgba(212,185,106,0.03)", borderLeft: "1px solid rgba(212,185,106,0.15)", borderRight: "1px solid rgba(212,185,106,0.05)" }}>
                <CheckCircleIcon style={{ width: 20, height: 20, color: "#d4b96a", flexShrink: 0, filter: "drop-shadow(0 0 4px rgba(212,185,106,0.5))" }} />
                <span style={{ color: "#d4b96a", fontSize: "0.88rem", lineHeight: 1.4, fontWeight: 500 }}>{row.propsmart}</span>
              </div>

              {/* Traditional column */}
              <div style={{ padding: "1.2rem 1rem", display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <XCircleIcon style={{ width: 20, height: 20, color: "rgba(239,68,68,0.5)", flexShrink: 0 }} />
                <span style={{ color: "rgba(201,209,232,0.4)", fontSize: "0.88rem", lineHeight: 1.4 }}>{row.traditional}</span>
              </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          style={{ textAlign: "center", marginTop: "4.5rem" }}
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(212,185,106,0.6)" }}
            whileTap={{ scale: 0.95 }}
            style={{ display: "inline-block", padding: "1rem 3.2rem", borderRadius: "3rem", background: "linear-gradient(135deg,#d4b96a,#f5e1a4,#d4b96a)", backgroundSize: "200% auto", color: "#0a0f2c", fontWeight: 700, fontSize: "0.95rem", letterSpacing: "0.08em", textDecoration: "none", boxShadow: "0 0 25px rgba(212,185,106,0.35)", transition: "background-position 0.5s" }}
            animate={{ backgroundPosition: ["0% center", "200% center", "0% center"] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          >
            START YOUR MANDATE →
          </motion.a>
        </motion.div>
      </div>
      </div>
    </section>
  );
}
