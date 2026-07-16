"use client";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

const funnel = [
  { stage: "01", icon: "📡", label: "Leads Generated",  count: 18400, suffix: "+", width: "100%", sublabel: "Via digital, physical & partner channels", color: "#d4b96a",  opacity: 0.2 },
  { stage: "02", icon: "🔍", label: "Leads Qualified",  count: 4200,  suffix: "+", width: "80%",  sublabel: "Screened against buyer intent criteria",  color: "#c8a24f",  opacity: 0.28 },
  { stage: "03", icon: "🏠", label: "Site Visits Done", count: 1800,  suffix: "+", width: "62%",  sublabel: "Curated property tours & presentations",   color: "#d4b96a",  opacity: 0.36 },
  { stage: "04", icon: "📋", label: "Proposals Sent",   count: 920,   suffix: "+", width: "46%",  sublabel: "Negotiation & pricing alignment stage",    color: "#c8a24f",  opacity: 0.46 },
  { stage: "05", icon: "🤝", label: "Deals Closed",     count: 720,   suffix: "+", width: "32%",  sublabel: "Registered sales across all mandates",    color: "#d4b96a",  opacity: 1    },
];

export default function SalesFunnel() {
  const headerRef   = useRef<HTMLDivElement>(null);
  const funnelRef   = useRef<HTMLDivElement>(null);
  const barRefs     = useRef<(HTMLDivElement | null)[]>([]);
  const numRefs     = useRef<(HTMLSpanElement | null)[]>([]);
  const iconRefs    = useRef<(HTMLDivElement | null)[]>([]);
  const counterObjs = useRef(funnel.map(() => ({ val: 0 })));

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Header
    if (headerRef.current) {
      gsap.from(headerRef.current.querySelectorAll(".sf-word"), {
        y: 55, opacity: 0, skewY: 3, duration: 0.72, stagger: 0.08, ease: "power3.out",
        scrollTrigger: { trigger: headerRef.current, start: "top 82%", once: true },
      });
    }

    if (!funnelRef.current) return;

    // Row slide-in from left
    const rows = funnelRef.current.querySelectorAll(".funnel-row");
    gsap.from(rows, {
      x: -55, opacity: 0,
      duration: 0.7, stagger: 0.13, ease: "power3.out",
      scrollTrigger: { trigger: funnelRef.current, start: "top 78%", once: true },
    });

    // Icon bounce in
    iconRefs.current.forEach((el, i) => {
      if (!el) return;
      gsap.from(el, {
        scale: 0, rotation: -20, opacity: 0,
        duration: 0.6, ease: "back.out(1.7)",
        delay: i * 0.12 + 0.3,
        scrollTrigger: { trigger: funnelRef.current, start: "top 78%", once: true },
      });
    });

    // Bar grow + counter
    barRefs.current.forEach((bar, i) => {
      if (!bar) return;
      const numEl = numRefs.current[i];
      const obj   = counterObjs.current[i];
      const pct   = parseFloat(funnel[i].width);

      // Animate width from 0 to target
      const barObj = { w: 0 };
      gsap.to(barObj, {
        w: pct,
        duration: 1.4,
        ease: "power3.out",
        delay: i * 0.13,
        scrollTrigger: { trigger: funnelRef.current, start: "top 78%", once: true },
        onUpdate() { bar.style.width = `${barObj.w}%`; },
      });

      // Counter
      if (numEl) {
        gsap.to(obj, {
          val: funnel[i].count,
          duration: 2.2,
          ease: "power2.out",
          delay: i * 0.13,
          scrollTrigger: { trigger: funnelRef.current, start: "top 78%", once: true },
          onUpdate() {
            numEl.textContent = Math.round(obj.val).toLocaleString("en-IN") + funnel[i].suffix;
          },
        });
      }
    });
  }, []);

  return (
    <section
      id="sales-funnel"
      style={{ background: "linear-gradient(180deg,#0a0f2c 0%,#050810 100%)", padding: "clamp(60px, 10vw, 120px) clamp(1.25rem, 4vw, 2rem)", position: "relative", overflow: "hidden" }}
    >
      {/* Subtle BG image */}
      <div style={{ position: "absolute", inset: 0 }}>
        <img src="/tower2.jpg" alt="" aria-hidden="true" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 40%", opacity: 0.07 }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,rgba(10,15,44,0.97),rgba(5,8,16,0.97))" }} />
      </div>

      {/* Animated scan line */}
      <div className="scan-line" style={{ zIndex: 2 }} />

      <div style={{ position: "relative", zIndex: 10, maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 350px), 1fr))", gap: "5rem", alignItems: "center" }}>

          {/* Left — header */}
          <div ref={headerRef}>
            <span style={{ fontSize: "0.78rem", letterSpacing: "0.18em", color: "#d4b96a", fontWeight: 600, display: "block", marginBottom: "1rem" }}>THE SALES ENGINE</span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 700, color: "#fff", lineHeight: 1.15, marginBottom: "1.5rem" }}>
              {["Our", "Conversion"].map(w => <span key={w} className="sf-word" style={{ display: "inline-block", marginRight: "0.3em" }}>{w}</span>)}
              <br />
              <span className="sf-word shimmer-heading-gold" style={{ display: "inline-block" }}>Funnel</span>
            </h2>
            <p style={{ color: "rgba(201,209,232,0.65)", fontSize: "1rem", lineHeight: 1.85, marginBottom: "2rem" }}>
              From cold lead to registered sale — our systematic pipeline turns market interest into verified closures through precision execution at every stage.
            </p>

            {/* KPI card */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75 }}
              style={{ background: "rgba(212,185,106,0.07)", border: "1px solid rgba(212,185,106,0.28)", borderRadius: "1.1rem", padding: "1.5rem", position: "relative", overflow: "hidden" }}
            >
              <div className="scan-line" />
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.8rem", fontWeight: 700 }} className="shimmer-heading-gold">3.9%</div>
              <div style={{ color: "#fff", fontWeight: 600, fontSize: "0.9rem", marginTop: "0.25rem" }}>Lead-to-Close Conversion</div>
              <div style={{ color: "rgba(201,209,232,0.5)", fontSize: "0.8rem", marginTop: "0.2rem" }}>Industry avg: 1.2% — we deliver 3.25× more</div>
            </motion.div>
          </div>

          {/* Right — funnel bars */}
          <div ref={funnelRef} style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
            {funnel.map((f, i) => (
              <div key={f.stage} className="funnel-row" style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}>

                {/* Stage icon */}
                <div
                  ref={el => { iconRefs.current[i] = el; }}
                  style={{ width: 42, height: 42, borderRadius: "50%", border: "1px solid rgba(212,185,106,0.3)", background: "rgba(212,185,106,0.07)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: "1.1rem" }}
                >
                  {f.icon}
                </div>

                {/* Bar + labels */}
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.32rem", alignItems: "center" }}>
                    <span style={{ color: "#fff", fontSize: "0.85rem", fontWeight: 500 }}>{f.label}</span>
                    <span
                      ref={el => { numRefs.current[i] = el; }}
                      style={{ fontFamily: "'Playfair Display', serif", fontSize: "0.98rem", fontWeight: 700, color: i === funnel.length - 1 ? "#d4b96a" : "#fff" }}
                    >
                      0
                    </span>
                  </div>

                  {/* Bar track */}
                  <div style={{ height: 34, background: "rgba(255,255,255,0.04)", borderRadius: "0.45rem", overflow: "hidden", position: "relative" }}>
                    {/* Scan line on bar */}
                    <div className="scan-line" />

                    {/* Animated fill */}
                    <div
                      ref={el => { barRefs.current[i] = el; }}
                      style={{
                        height: "100%", width: 0,
                        borderRadius: "0.45rem",
                        background: i === funnel.length - 1
                          ? "linear-gradient(90deg,#d4b96a,#f5e1a4,#d4b96a)"
                          : `rgba(212,185,106,${f.opacity})`,
                        backgroundSize: "200% auto",
                        boxShadow: i === funnel.length - 1 ? "0 0 22px rgba(212,185,106,0.55)" : "none",
                        position: "relative", zIndex: 1,
                        display: "flex", alignItems: "center", paddingLeft: "0.75rem",
                        transition: "box-shadow 0.3s",
                      }}
                    >
                      <span style={{
                        fontSize: "0.7rem",
                        color: i === funnel.length - 1 ? "#0a0f2c" : "rgba(201,209,232,0.55)",
                        fontWeight: 600, whiteSpace: "nowrap", letterSpacing: "0.04em",
                        opacity: 0.9,
                      }}>
                        {f.sublabel}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Connecting arrow at bottom */}
            <motion.div
              initial={{ opacity: 0, scaleY: 0 }}
              whileInView={{ opacity: 1, scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginTop: "0.5rem", paddingLeft: "2rem" }}
            >
              <div style={{ width: 2, height: 32, background: "linear-gradient(to bottom,rgba(212,185,106,0.5),transparent)", borderRadius: 1 }} />
              <span style={{ fontSize: "0.75rem", color: "rgba(212,185,106,0.6)", letterSpacing: "0.08em" }}>DEAL REGISTERED ↓</span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
