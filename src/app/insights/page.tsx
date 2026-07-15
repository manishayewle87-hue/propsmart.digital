import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Insights & Market Reports | PROPSMART Realty",
  description: "Data-driven insights, market reports, and real estate sales strategies from PROPSMART.",
};

const articles = [
  {
    title: "Why Top Developers Are Abandoning Traditional Brokerage Networks",
    category: "Strategy",
    date: "July 12, 2026",
    image: "/skyline.jpg",
    excerpt: "The traditional channel partner model is facing a crisis of accountability. Discover why mandate-driven sales are producing 3x higher conversion rates.",
  },
  {
    title: "Pricing Psychology: Achieving 12% Above Ask in Saturated Markets",
    category: "Market Analysis",
    date: "June 28, 2026",
    image: "/tower2.jpg",
    excerpt: "Data from our last 40 mandates reveals that developers who optimize launch pricing based on micro-market velocity consistently beat targets.",
  },
  {
    title: "The Rise of SalesOS: How Tech is Transforming Real Estate CRM",
    category: "Technology",
    date: "June 15, 2026",
    image: "/lobby.jpg",
    excerpt: "Spreadsheets are dead. We explore how purpose-built CRMs like SalesOS are driving a 40% reduction in lead leakage.",
  },
];

export default function InsightsPage() {
  return (
    <main style={{ minHeight: "100vh", background: "#050810", color: "#fff", paddingTop: 120 }}>
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "2rem 2rem 5rem" }}>
        
        {/* Header */}
        <div style={{ marginBottom: "5rem" }}>
          <span style={{ fontSize: "0.85rem", letterSpacing: "0.15em", color: "#d4b96a", fontWeight: 600, display: "block", marginBottom: "1rem" }}>
            MARKET INTELLIGENCE
          </span>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(3rem, 5vw, 4rem)", fontWeight: 700, lineHeight: 1.1, marginBottom: "1.5rem" }}>
            Insights & Reports
          </h1>
          <p style={{ fontSize: "1.1rem", color: "rgba(201,209,232,0.65)", maxWidth: 640 }}>
            Data-backed analysis and strategic sales execution strategies drawn directly from our extensive portfolio of developer sole selling mandates in the Pune real estate market.
          </p>
        </div>

        {/* Article Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "3rem" }}>
          {articles.map((article) => (
            <div key={article.title} className="article-card" style={{ display: "flex", flexDirection: "column", background: "rgba(255,255,255,0.03)", borderRadius: "1rem", overflow: "hidden", border: "1px solid rgba(212,185,106,0.15)", transition: "transform 0.3s, box-shadow 0.3s", cursor: "pointer" }}>
              <div style={{ height: 240, overflow: "hidden", position: "relative" }}>
                <img src={article.image} alt={article.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <div style={{ position: "absolute", top: "1rem", left: "1rem", background: "rgba(10,15,44,0.8)", backdropFilter: "blur(4px)", padding: "0.3rem 0.8rem", borderRadius: "2rem", fontSize: "0.75rem", fontWeight: 600, color: "#d4b96a", letterSpacing: "0.05em" }}>
                  {article.category}
                </div>
              </div>
              <div style={{ padding: "2rem" }}>
                <div style={{ fontSize: "0.8rem", color: "rgba(201,209,232,0.5)", marginBottom: "1rem" }}>
                  {article.date}
                </div>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", fontWeight: 700, lineHeight: 1.3, marginBottom: "1rem" }}>
                  {article.title}
                </h2>
                <p style={{ color: "rgba(201,209,232,0.6)", fontSize: "0.95rem", lineHeight: 1.6, marginBottom: "1.5rem" }}>
                  {article.excerpt}
                </p>
                <div style={{ color: "#d4b96a", fontSize: "0.85rem", fontWeight: 700, letterSpacing: "0.1em" }}>
                  READ ARTICLE →
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section style={{ borderTop: "1px solid rgba(212,185,106,0.1)", background: "rgba(10,15,44,0.3)" }}>
        <div style={{ maxWidth: 800, margin: "0 auto", padding: "6rem 2rem", textAlign: "center" }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", color: "#fff", marginBottom: "1rem" }}>
            Subscribe to our Intelligence Brief
          </h2>
          <p style={{ color: "rgba(201,209,232,0.6)", marginBottom: "2.5rem" }}>
            Get our latest real estate market analysis delivered directly to your inbox every month. No spam, just pure signal.
          </p>
          <div style={{ display: "flex", gap: "1rem", maxWidth: 500, margin: "0 auto" }}>
            <input 
              type="email" 
              placeholder="Enter your work email" 
              style={{ flex: 1, padding: "1rem 1.5rem", borderRadius: "3rem", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(212,185,106,0.3)", color: "#fff", outline: "none" }} 
            />
            <button style={{ padding: "1rem 2rem", borderRadius: "3rem", background: "#d4b96a", color: "#0a0f2c", fontWeight: 700, border: "none", cursor: "pointer", letterSpacing: "0.05em" }}>
              SUBSCRIBE
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
