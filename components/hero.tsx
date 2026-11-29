import Link from "next/link";
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, Mail, MapPin, Phone, Clock } from "lucide-react";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="hero container">
      <div className="hero-copy">
        <p className="hero-kicker" style={{ color: "#00e676" }}>
          NETWORK & SECURITY ENGINEER
        </p>
        <h1 style={{ margin: "0.4rem 0 0.2rem", fontSize: "clamp(2.4rem, 6vw, 4.2rem)", lineHeight: 1.05, letterSpacing: "-0.03em" }}>
          César Andrés<br />
          <span style={{ color: "#00e676" }}>Monge Corrales</span>
        </h1>
        <p className="hero-lead" style={{ maxWidth: "520px", marginTop: "1rem", color: "#a0aec0" }}>
          Designing secure, resilient and scalable network architectures to protect what matters and connect what’s next.
        </p>

        <div className="hero-actions" style={{ marginTop: "1.6rem" }}>
          <Link className="button button-primary" href="#projects" style={{ background: "#00e676", color: "#0a0f0a", border: "none" }}>
            VIEW MY WORK <ArrowUpRight size={16} />
          </Link>
          <Link className="button button-ghost" href="/resume" style={{ borderColor: "#334155" }}>
            DOWNLOAD CV <Download size={16} />
          </Link>
        </div>

        <div className="hero-social" style={{ marginTop: "1.4rem", gap: "1rem" }}>
          <a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
          <a href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
          <a href={`mailto:${site.email}`} aria-label="Email"><Mail size={18} /></a>
        </div>

        <div className="hero-info-cards" style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "1rem",
          marginTop: "2rem",
          background: "rgba(15, 23, 42, 0.6)",
          border: "1px solid #1e293b",
          borderRadius: "12px",
          padding: "1rem"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <MapPin size={18} color="#00e676" />
            <div>
              <small style={{ color: "#64748b", fontSize: "0.7rem" }}>LOCATION</small>
              <div style={{ fontSize: "0.9rem" }}>San José, Costa Rica</div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <Mail size={18} color="#00e676" />
            <div>
              <small style={{ color: "#64748b", fontSize: "0.7rem" }}>EMAIL</small>
              <div style={{ fontSize: "0.85rem" }}>{site.email}</div>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <Clock size={18} color="#00e676" />
            <div>
              <small style={{ color: "#64748b", fontSize: "0.7rem" }}>AVAILABILITY</small>
              <div style={{ fontSize: "0.9rem" }}>Open to opportunities</div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-visual" style={{ position: "relative", height: "480px" }}>
        {/* Simple CSS globe approximation */}
        <div style={{
          width: "420px",
          height: "420px",
          borderRadius: "50%",
          border: "1px solid rgba(0, 230, 118, 0.25)",
          position: "absolute",
          right: "0",
          top: "50%",
          transform: "translateY(-50%)",
          background: "radial-gradient(circle at 40% 40%, rgba(0,230,118,0.08), transparent 60%)",
          boxShadow: "0 0 60px rgba(0, 230, 118, 0.15)"
        }} />
        <div style={{
          position: "absolute",
          right: "40px",
          top: "50%",
          transform: "translateY(-50%)",
          width: "340px",
          height: "340px",
          borderRadius: "50%",
          border: "1px dashed rgba(0, 230, 118, 0.3)"
        }} />
      </div>

      <Link href="#about" className="scroll-cue">
        <ArrowDown size={16} /> SCROLL DOWN
      </Link>
    </section>
  );
}
