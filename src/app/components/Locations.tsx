"use client";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { MapPinIcon } from "@heroicons/react/24/outline";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import TiltCard from "./TiltCard";

const locations = [
  { city: "Mumbai",    desc: "Headquarters — BKC, Lower Parel, Thane, Navi Mumbai",       projects: "48 projects" },
  { city: "Pune",      desc: "Kharadi, Baner, Wakad, Hadapsar",                            projects: "24 projects" },
  { city: "Bengaluru", desc: "Whitefield, Sarjapur, Hebbal, Electronic City",              projects: "18 projects" },
  { city: "Hyderabad", desc: "Gachibowli, HITEC City, Kokapet, Shamshabad",               projects: "14 projects" },
  { city: "Delhi NCR", desc: "Gurugram, Noida, Greater Noida, Dwarka Expressway",          projects: "20 projects" },
  { city: "Chennai",   desc: "OMR, Perumbakkam, Anna Nagar, Porur",                        projects: "9 projects"  },
];

export default function Locations() {
  const gridRef   = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (headerRef.current) {
      gsap.from(headerRef.current.querySelectorAll(".loc-word"), {
        y: 50, opacity: 0, skewY: 3, duration: 0.72, stagger: 0.09, ease: "power3.out",
        scrollTrigger: { trigger: headerRef.current, start: "top 82%", once: true },
      });
    }

    if (gridRef.current) {
      gsap.from(gridRef.current.querySelectorAll(".loc-card"), {
        y: 60, opacity: 0, scale: 0.94, duration: 0.65, stagger: 0.09, ease: "power3.out",
        scrollTrigger: { trigger: gridRef.current, start: "top 78%", once: true },
      });
    }
  }, []);

  return (
    <section
      id="locations"
      style={{ background: "linear-gradient(180deg,#0a0f2c 0%,#050810 100%)", padding: "clamp(60px, 10vw, 120px) clamp(1.25rem, 4vw, 2rem)", position: "relative", overflow: "hidden" }}
    >
      <div style={{ position: "absolute", top: "20%", right: "-5%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle,rgba(43,59,140,0.28) 0%,transparent 70%)", filter: "blur(60px)", pointerEvents: "none" }} aria-hidden="true" />

      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Header */}
        <div ref={headerRef} style={{ textAlign: "center", marginBottom: "4rem" }}>
          <span style={{ fontSize: "0.78rem", letterSpacing: "0.18em", color: "#d4b96a", fontWeight: 600, display: "block", marginBottom: "1rem" }}>PAN-INDIA PRESENCE</span>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem,5vw,3.5rem)", fontWeight: 700, color: "#fff", marginBottom: "1.2rem", lineHeight: 1.15 }}>
            {["Operating", "Across"].map(w => (
              <span key={w} className="loc-word" style={{ display: "inline-block", marginRight: "0.3em" }}>{w}</span>
            ))}
            <br />
            <span className="loc-word" style={{ display: "inline-block", background: "linear-gradient(135deg,#d4b96a,#f5e1a4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              India's Key Markets
            </span>
          </h2>
          <p style={{ color: "rgba(201,209,232,0.65)", fontSize: "1.05rem", maxWidth: 550, margin: "0 auto", lineHeight: 1.7 }}>
            15+ cities. Local expertise. National standards. We bring institutional-grade sales infrastructure wherever your project stands.
          </p>
        </div>

        {/* Cards */}
        <div ref={gridRef} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: "1.5rem" }}>
          {locations.map((loc) => (
            <TiltCard
              key={loc.city}
              className="loc-card"
              maxTilt={10}
              style={{
                background: "rgba(255,255,255,0.05)",
                backdropFilter: "blur(12px)",
                border: "1px solid rgba(212,185,106,0.13)",
                borderRadius: "1.25rem",
                padding: "1.75rem",
                display: "flex",
                gap: "1.25rem",
                alignItems: "flex-start",
                cursor: "default",
              }}
            >
              <motion.div
                whileHover={{ borderColor: "rgba(212,185,106,0.45)", boxShadow: "0 16px 44px rgba(0,0,0,0.25)" }}
                style={{ display: "flex", gap: "1.25rem", alignItems: "flex-start", borderRadius: "inherit" }}
              >
                <div style={{ width: 46, height: 46, borderRadius: "0.75rem", background: "rgba(212,185,106,0.1)", border: "1px solid rgba(212,185,106,0.22)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <MapPinIcon style={{ width: 22, height: 22, color: "#d4b96a" }} />
                </div>
                <div>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.2rem", fontWeight: 600, color: "#fff", marginBottom: "0.4rem" }}>{loc.city}</h3>
                  <p style={{ color: "rgba(201,209,232,0.6)", fontSize: "0.85rem", lineHeight: 1.6, marginBottom: "0.6rem" }}>{loc.desc}</p>
                  <span style={{ fontSize: "0.75rem", letterSpacing: "0.1em", color: "#d4b96a", fontWeight: 600, background: "rgba(212,185,106,0.1)", padding: "0.2rem 0.7rem", borderRadius: "1rem", border: "1px solid rgba(212,185,106,0.25)" }}>
                    {loc.projects}
                  </span>
                </div>
              </motion.div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
