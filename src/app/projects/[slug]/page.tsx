import { notFound } from "next/navigation";
import { projectsData } from "../../../data/projects";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export function generateStaticParams() {
  return projectsData.map((p) => ({
    slug: p.slug,
  }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = projectsData.find((p) => p.slug === params.slug);
  if (!project) return { title: "Project Not Found" };
  
  return {
    title: `${project.name} | PROPSMART Mandate Case Study`,
    description: project.description.substring(0, 160) + "...",
  };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = projectsData.find((p) => p.slug === params.slug);
  
  if (!project) {
    notFound();
  }

  return (
    <main style={{ minHeight: "100vh", background: "#050810", color: "#fff", paddingTop: 80 }}>
      {/* Hero Section */}
      <section style={{ position: "relative", height: "70vh", minHeight: 600, display: "flex", alignItems: "flex-end", padding: "4rem 2rem", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
          <img 
            src={project.image} 
            alt={project.name} 
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 30%" }} 
          />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, #050810 0%, rgba(5,8,16,0.6) 40%, rgba(5,8,16,0.2) 100%)" }} />
        </div>
        
        <div style={{ position: "relative", zIndex: 10, maxWidth: 1200, margin: "0 auto", width: "100%" }}>
          <Link href="/" style={{ color: "#d4b96a", textDecoration: "none", fontSize: "0.85rem", letterSpacing: "0.1em", fontWeight: 600, display: "inline-block", marginBottom: "1.5rem" }}>
            ← BACK TO MANDATES
          </Link>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1rem" }}>
            <span style={{ background: `${project.badgeColor}22`, border: `1px solid ${project.badgeColor}66`, borderRadius: "2rem", padding: "0.4rem 1rem", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.12em", color: project.badgeColor }}>
              {project.badge}
            </span>
            <span style={{ color: "rgba(201,209,232,0.7)", fontSize: "0.9rem", letterSpacing: "0.05em" }}>
              {project.city}
            </span>
          </div>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(3rem, 6vw, 5rem)", fontWeight: 700, lineHeight: 1.1, marginBottom: "1rem", textShadow: "0 4px 20px rgba(0,0,0,0.5)" }}>
            {project.name}
          </h1>
          <p style={{ fontSize: "1.2rem", color: "#d4b96a", letterSpacing: "0.1em", fontWeight: 500, textTransform: "uppercase" }}>
            {project.type}
          </p>
        </div>
      </section>

      {/* Stats Bar */}
      <section style={{ borderBottom: "1px solid rgba(212,185,106,0.1)", background: "rgba(10,15,44,0.3)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "2rem", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "2rem" }}>
          {[
            { label: "Total Value", value: project.stats.value },
            { label: "Inventory", value: project.stats.units },
            { label: "Timeline", value: project.stats.timeline },
            { label: "Sold Status", value: project.stats.sold },
          ].map(stat => (
            <div key={stat.label} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", fontWeight: 700, color: "#fff", marginBottom: "0.25rem" }}>
                {stat.value}
              </div>
              <div style={{ color: "rgba(212,185,106,0.8)", fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Content Section */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "5rem 2rem", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 500px), 1fr))", gap: "4rem" }}>
        <div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", color: "#fff", marginBottom: "1.5rem" }}>The Mandate Challenge</h2>
          <p style={{ color: "rgba(201,209,232,0.8)", fontSize: "1.1rem", lineHeight: 1.8, marginBottom: "2.5rem" }}>
            {project.description}
          </p>
          
          <h3 style={{ fontSize: "1rem", color: "#d4b96a", letterSpacing: "0.1em", fontWeight: 600, marginBottom: "1.5rem", textTransform: "uppercase" }}>
            Key Execution Highlights
          </h3>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "1rem" }}>
            {project.deliverables.map((item, i) => (
              <li key={i} style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                <span style={{ color: "#d4b96a", fontSize: "1.2rem", lineHeight: 1.2 }}>✦</span>
                <span style={{ color: "rgba(201,209,232,0.85)", fontSize: "1.05rem", lineHeight: 1.6 }}>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        
        {/* Simple Gallery */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          {project.gallery.slice(1).map((img, i) => (
            <div key={i} style={{ position: "relative", height: 300, borderRadius: "1rem", overflow: "hidden", border: "1px solid rgba(212,185,106,0.15)" }}>
              <img src={img} alt={`Gallery ${i}`} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ textAlign: "center", padding: "5rem 2rem 8rem", background: "linear-gradient(to top, rgba(10,15,44,0.8), transparent)" }}>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.5rem", color: "#fff", marginBottom: "1.5rem" }}>
          Ready for similar results?
        </h2>
        <Link href="/#contact" style={{ display: "inline-block", padding: "1.2rem 3.5rem", borderRadius: "3rem", background: "linear-gradient(135deg,#d4b96a,#f5e1a4,#d4b96a)", color: "#0a0f2c", fontWeight: 700, fontSize: "1rem", letterSpacing: "0.08em", textDecoration: "none", boxShadow: "0 0 30px rgba(212,185,106,0.3)" }}>
          DISCUSS YOUR PROJECT
        </Link>
      </section>
    </main>
  );
}
