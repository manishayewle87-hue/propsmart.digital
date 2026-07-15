import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | PROPSMART Realty",
  description: "Learn about PROPSMART Realty's leadership, our zero sub-brokering philosophy, and how our SalesOS platform transforms real estate mandates.",
};

export default function AboutPage() {
  return (
    <main style={{ minHeight: "100vh", background: "#050810", color: "#fff", paddingTop: 120 }}>
      {/* Hero */}
      <section style={{ maxWidth: 1000, margin: "0 auto", padding: "4rem 2rem", textAlign: "center" }}>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(3rem, 6vw, 4.5rem)", fontWeight: 700, lineHeight: 1.1, marginBottom: "1.5rem" }}>
          <span style={{ color: "rgba(201,209,232,0.4)" }}>We are</span> PROPSMART
        </h1>
        <p style={{ fontSize: "1.2rem", color: "rgba(201,209,232,0.8)", lineHeight: 1.8, maxWidth: 800, margin: "0 auto" }}>
          Born from the realization that traditional brokerage models are fundamentally flawed, PROPSMART was established to give tier-1 developers the enterprise sales engine they actually deserve. As the top real estate sales mandate company in Pune, we dominate the Pune real estate market. No fragmented teams, no sub-brokering, and no conflicting interests. Just pure, data-backed execution for your exclusive property sales mandate.
        </p>
      </section>

      {/* Leadership Grid */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "5rem 2rem" }}>
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <span style={{ fontSize: "0.85rem", letterSpacing: "0.15em", color: "#d4b96a", fontWeight: 600, display: "block", marginBottom: "1rem" }}>
            OUR LEADERSHIP
          </span>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.5rem", fontWeight: 700 }}>
            The Architects of Growth
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "3rem" }}>
          {[
            { name: "Arjun Verma", role: "Chief Executive Officer", desc: "15+ years in tier-1 real estate strategy and sales operations.", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80" },
            { name: "Priya Nair", role: "Chief Revenue Officer", desc: "Former VP at Lodha. Architect of the SalesOS platform.", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80" },
            { name: "Rahul Deshmukh", role: "Head of Mandates", desc: "Expert in HNI buyer acquisition and portfolio execution.", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80" },
          ].map((leader) => (
            <div key={leader.name} style={{ textAlign: "center" }}>
              <div style={{ width: 220, height: 220, margin: "0 auto 1.5rem", borderRadius: "50%", overflow: "hidden", border: "2px solid rgba(212,185,106,0.3)", padding: 4 }}>
                <img src={leader.img} alt={leader.name} style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }} />
              </div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", color: "#d4b96a", marginBottom: "0.25rem" }}>
                {leader.name}
              </h3>
              <div style={{ color: "#fff", fontSize: "0.95rem", fontWeight: 600, marginBottom: "0.75rem" }}>
                {leader.role}
              </div>
              <p style={{ color: "rgba(201,209,232,0.6)", fontSize: "0.9rem", lineHeight: 1.6, maxWidth: 260, margin: "0 auto" }}>
                {leader.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ textAlign: "center", padding: "6rem 2rem", background: "rgba(10,15,44,0.4)" }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.5rem", color: "#fff", marginBottom: "1.5rem" }}>
          Ready to scale your next project?
        </h2>
        <Link href="/#contact" style={{ display: "inline-block", padding: "1.2rem 3.5rem", borderRadius: "3rem", background: "linear-gradient(135deg,#d4b96a,#f5e1a4,#d4b96a)", color: "#0a0f2c", fontWeight: 700, fontSize: "1rem", letterSpacing: "0.08em", textDecoration: "none", boxShadow: "0 0 30px rgba(212,185,106,0.3)" }}>
          TALK TO US
        </Link>
      </section>
    </main>
  );
}
