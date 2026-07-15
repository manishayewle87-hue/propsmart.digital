"use client";

const items = [
  "₹2500Cr+ Sales Managed",
  "120+ Projects Mandated",
  "15+ Cities",
  "98% Client Retention",
  "Exclusive Mandate Model",
  "SalesOS™ Technology",
  "Zero Sub-Brokering",
  "14-Day Go-Live",
];

export default function MarqueeTicker() {
  const doubled = [...items, ...items]; // doubled for seamless loop

  return (
    <div
      style={{
        background: "rgba(212,185,106,0.06)",
        borderTop: "1px solid rgba(212,185,106,0.12)",
        borderBottom: "1px solid rgba(212,185,106,0.12)",
        overflow: "hidden",
        padding: "0.9rem 0",
        position: "relative",
        zIndex: 20,
      }}
      aria-hidden="true"
    >
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <span
            key={i}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "1.5rem",
              padding: "0 2rem",
              fontSize: "0.78rem",
              fontWeight: 600,
              letterSpacing: "0.14em",
              color: "rgba(212,185,106,0.75)",
              textTransform: "uppercase",
            }}
          >
            {item}
            <span style={{ color: "rgba(212,185,106,0.3)", fontSize: "1rem" }}>◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
