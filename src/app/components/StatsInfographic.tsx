"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

interface Ring {
  label: string; sublabel: string;
  percent: number; display: string; color: string;
}

const rings: Ring[] = [
  { label: "Client Retention",   sublabel: "Year-over-year",           percent: 98, display: "98%", color: "#d4b96a" },
  { label: "Deal Closure Rate",  sublabel: "Across all mandates",      percent: 94, display: "94%", color: "#c8a24f" },
  { label: "Above-Ask Pricing",  sublabel: "Projects beat target",     percent: 87, display: "87%", color: "#e8cc88" },
  { label: "On-Time Delivery",   sublabel: "Vs sales timeline target", percent: 92, display: "92%", color: "#b8922a" },
];

const bars = [
  { city: "Mumbai",    value: 48, max: 48, label: "48 Projects" },
  { city: "Delhi NCR", value: 20, max: 48, label: "20 Projects" },
  { city: "Pune",      value: 24, max: 48, label: "24 Projects" },
  { city: "Bengaluru", value: 18, max: 48, label: "18 Projects" },
  { city: "Hyderabad", value: 14, max: 48, label: "14 Projects" },
  { city: "Chennai",   value: 9,  max: 48, label: "9 Projects"  },
];

const RADIUS = 52;
const CIRC   = 2 * Math.PI * RADIUS;

function RingChart({ ring, index }: { ring: Ring; index: number }) {
  const circleRef   = useRef<SVGCircleElement>(null);
  const glowRef     = useRef<SVGCircleElement>(null);
  const numRef      = useRef<HTMLDivElement>(null);
  const wrapRef     = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el  = circleRef.current;
    const gl  = glowRef.current;
    const nm  = numRef.current;
    const wr  = wrapRef.current;
    if (!el || !nm) return;

    const obj = { val: 0, dash: CIRC };
    const offset = CIRC * (1 - ring.percent / 100);

    gsap.to(obj, {
      val: ring.percent,
      dash: offset,
      duration: 2.2,
      ease: "power2.out",
      delay: index * 0.18,
      scrollTrigger: { trigger: nm, start: "top 86%", once: true },
      onUpdate() {
        el.style.strokeDashoffset = String(obj.dash);
        if (gl) gl.style.strokeDashoffset = String(obj.dash);
        nm.textContent = `${Math.round(obj.val)}%`;
      },
      onComplete() {
        setDone(true);
        // Glow pulse via GSAP
        if (wr) {
          gsap.fromTo(wr,
            { boxShadow: `0 0 0 0 ${ring.color}80` },
            { boxShadow: `0 0 0 16px ${ring.color}00`, duration: 0.9, ease: "power2.out" }
          );
        }
      },
    });
  }, [ring, index]);

  return (
    <div ref={wrapRef} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem", borderRadius: "50%" }}>
      {/* SVG ring */}
      <div style={{ position: "relative", width: 136, height: 136 }}>
        {/* Outer rotating halo (always spinning) */}
        <svg
          width="136" height="136" viewBox="0 0 136 136"
          className="spin-ring"
          style={{ position: "absolute", inset: 0, opacity: 0.35 }}
          aria-hidden="true"
        >
          <circle cx="68" cy="68" r="60" fill="none"
            stroke={`url(#halo-${index})`} strokeWidth="1"
            strokeDasharray="8 12" strokeLinecap="round"
          />
          <defs>
            <linearGradient id={`halo-${index}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={ring.color} stopOpacity="0.8" />
              <stop offset="100%" stopColor={ring.color} stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>

        {/* Main ring SVG */}
        <svg width="136" height="136" viewBox="0 0 136 136" style={{ transform: "rotate(-90deg)", position: "absolute", inset: 0 }}>
          {/* Track */}
          <circle cx="68" cy="68" r={RADIUS} fill="none" stroke="rgba(212,185,106,0.08)" strokeWidth="9" />

          {/* Glow (blurred duplicate) */}
          <circle
            ref={glowRef}
            cx="68" cy="68" r={RADIUS}
            fill="none"
            stroke={ring.color}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={CIRC}
            strokeDashoffset={CIRC}
            style={{ opacity: 0.25, filter: `blur(4px)` }}
          />

          {/* Main progress arc */}
          <circle
            ref={circleRef}
            cx="68" cy="68" r={RADIUS}
            fill="none"
            stroke={ring.color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={CIRC}
            strokeDashoffset={CIRC}
            style={{ filter: `drop-shadow(0 0 5px ${ring.color}80)` }}
          />

          {/* Tick marks at 10% intervals */}
          {[10,20,30,40,50,60,70,80,90].map((pct) => {
            const angle = (pct / 100) * 360 - 90;
            const rad   = (angle * Math.PI) / 180;
            const inner = RADIUS - 6;
            const outer = RADIUS + 2;
            const x1 = 68 + inner * Math.cos(rad);
            const y1 = 68 + inner * Math.sin(rad);
            const x2 = 68 + outer * Math.cos(rad);
            const y2 = 68 + outer * Math.sin(rad);
            return <line key={pct} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(212,185,106,0.2)" strokeWidth="1" />;
          })}
        </svg>

        {/* Center number */}
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <div
            ref={numRef}
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "1.65rem", fontWeight: 700,
              background: `linear-gradient(135deg,${ring.color},#f5e1a4)`,
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
            }}
          >
            0%
          </div>
          {done && (
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: ring.color, marginTop: 2, boxShadow: `0 0 8px ${ring.color}` }} />
          )}
        </div>
      </div>

      {/* Label */}
      <div style={{ textAlign: "center" }}>
        <div style={{ color: "#fff", fontWeight: 600, fontSize: "0.9rem", marginBottom: "0.2rem" }}>{ring.label}</div>
        <div style={{ color: "rgba(201,209,232,0.48)", fontSize: "0.73rem", letterSpacing: "0.05em" }}>{ring.sublabel}</div>
      </div>
    </div>
  );
}

function BarChart() {
  const barRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pctRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    barRefs.current.forEach((el, i) => {
      if (!el) return;
      const pct = (bars[i].value / bars[i].max) * 100;
      const pctEl = pctRefs.current[i];

      const obj = { w: 0 };
      gsap.to(obj, {
        w: pct,
        duration: 1.4,
        ease: "power3.out",
        delay: i * 0.1,
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
        onUpdate() {
          el.style.width = `${obj.w}%`;
          if (pctEl) pctEl.textContent = `${Math.round(obj.w)}%`;
        },
      });
    });
  }, []);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem" }}>
      {bars.map((b, i) => {
        const pct = (b.value / b.max) * 100;
        return (
          <div key={b.city}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.38rem", alignItems: "center" }}>
              <span style={{ color: "#fff", fontSize: "0.87rem", fontWeight: 500 }}>{b.city}</span>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <span ref={el => { pctRefs.current[i] = el; }} style={{ color: "rgba(201,209,232,0.45)", fontSize: "0.72rem" }}>0%</span>
                <span style={{ color: "#d4b96a", fontSize: "0.8rem", fontWeight: 600 }}>{b.label}</span>
              </div>
            </div>
            {/* Track */}
            <div style={{ height: 9, background: "rgba(212,185,106,0.08)", borderRadius: 5, overflow: "hidden", position: "relative" }}>
              {/* Scan line over bar */}
              <div className="scan-line" style={{ zIndex: 2 }} />
              <div
                ref={el => { barRefs.current[i] = el; }}
                style={{
                  height: "100%", width: 0,
                  borderRadius: 5,
                  background: `linear-gradient(90deg,${i % 2 === 0 ? "#d4b96a" : "#c8a24f"},#f5e1a4)`,
                  boxShadow: "0 0 10px rgba(212,185,106,0.45)",
                  position: "relative", zIndex: 1,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function StatsInfographic() {
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (headerRef.current) {
      gsap.from(headerRef.current.querySelectorAll(".si-word"), {
        y: 50, opacity: 0, skewY: 3, duration: 0.72, stagger: 0.08, ease: "power3.out",
        scrollTrigger: { trigger: headerRef.current, start: "top 82%", once: true },
      });
    }
  }, []);

  return (
    <section id="stats-infographic" style={{ position: "relative", padding: "clamp(60px, 10vw, 120px) clamp(1.25rem, 4vw, 2rem)", overflow: "hidden" }}>
      {/* Skyline BG */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <img src="/skyline.jpg" alt="" aria-hidden="true" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 30%" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,rgba(5,8,16,0.93) 0%,rgba(10,15,44,0.89) 50%,rgba(5,8,16,0.96) 100%)" }} />
      </div>

      {/* Scan line across whole section */}
      <div className="scan-line" style={{ zIndex: 5 }} />

      <div style={{ position: "relative", zIndex: 10, maxWidth: 1200, margin: "0 auto" }}>
        {/* Header */}
        <div ref={headerRef} style={{ textAlign: "center", marginBottom: "5rem" }}>
          <span style={{ fontSize: "0.78rem", letterSpacing: "0.18em", color: "#d4b96a", fontWeight: 600, display: "block", marginBottom: "1rem" }}>PERFORMANCE METRICS</span>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem,5vw,3.5rem)", fontWeight: 700, color: "#fff", lineHeight: 1.15, marginBottom: "1.2rem" }}>
            {["Numbers", "That"].map(w => <span key={w} className="si-word" style={{ display: "inline-block", marginRight: "0.3em" }}>{w}</span>)}
            <span className="si-word shimmer-heading-gold" style={{ display: "inline-block" }}>Prove It</span>
          </h2>
          <p style={{ color: "rgba(201,209,232,0.65)", fontSize: "1.05rem", maxWidth: 540, margin: "0 auto", lineHeight: 1.7 }}>
            Data drawn from 120+ active mandates across India's most competitive real estate markets.
          </p>
        </div>

        {/* Two-column layout */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 400px), 1fr))", gap: "5rem", alignItems: "center" }}>

          {/* Rings */}
          <div>
            <div style={{ fontSize: "0.78rem", letterSpacing: "0.15em", color: "#d4b96a", fontWeight: 600, marginBottom: "2.5rem" }}>MANDATE PERFORMANCE SCORECARD</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2.8rem" }}>
              {rings.map((r, i) => <RingChart key={r.label} ring={r} index={i} />)}
            </div>
          </div>

          {/* Bar chart card */}
          <div>
            <div style={{ background: "rgba(255,255,255,0.04)", backdropFilter: "blur(14px)", border: "1px solid rgba(212,185,106,0.15)", borderRadius: "1.5rem", overflow: "hidden" }}>
              {/* Lobby image header */}
              <div style={{ position: "relative", height: 185, overflow: "hidden" }}>
                <img src="/lobby.jpg" alt="Luxury lobby" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 40%" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top,rgba(5,8,16,0.92),transparent 60%)" }} />
                <div style={{ position: "absolute", bottom: "1rem", left: "1.5rem" }}>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", fontWeight: 600, color: "#fff" }}>City-wise Project Distribution</div>
                  <div style={{ fontSize: "0.75rem", color: "rgba(201,209,232,0.6)", marginTop: "0.2rem" }}>133 active mandates across 6 metro cities</div>
                </div>
              </div>
              {/* Bars */}
              <div style={{ padding: "1.75rem" }}>
                <BarChart />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
