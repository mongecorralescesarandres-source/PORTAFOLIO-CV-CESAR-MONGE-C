import Link from "next/link";
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, Mail, Phone, Network, Shield, Workflow } from "lucide-react";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="hero container">
      <div className="hero-copy">
        <div className="availability">
          <span className="status-dot" /> {site.availability}
        </div>
        <p className="hero-kicker">NETWORK ENGINEERING <span>×</span> SECURITY</p>
        <h1 style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)", lineHeight: 1.1 }}>
          {site.name.toUpperCase()}
        </h1>
        <p style={{ fontSize: "1.35rem", fontWeight: 600, margin: "0.6rem 0 0.3rem", color: "#e2e8f0" }}>
          {site.role}
        </p>
        <p style={{ fontSize: "1.05rem", color: "#94a3b8", marginBottom: "1rem" }}>
          {site.title}
        </p>
        <p style={{ marginBottom: "1.2rem" }}>
          <span className="location-pin" /> {site.location}
        </p>

        <div className="hero-contact" style={{ display: "flex", flexDirection: "column", gap: "0.45rem", marginBottom: "1.5rem", fontSize: "0.95rem" }}>
          <a href={`tel:${site.phone}`} style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#cbd5e1" }}>
            <Phone size={16} /> {site.phone}
          </a>
          <a href={`mailto:${site.email}`} style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#cbd5e1" }}>
            <Mail size={16} /> {site.email}
          </a>
          <a href={site.url} target="_blank" rel="noreferrer" style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "#38bdf8" }}>
            Portfolio
          </a>
        </div>

        <div className="hero-actions">
          <Link className="button button-primary" href="#projects">
            Explore my work <ArrowUpRight size={17} />
          </Link>
          <Link className="button button-ghost" href="/resume">
            View résumé <Download size={16} />
          </Link>
        </div>

        <div className="hero-social" style={{ marginTop: "1.2rem" }}>
          {site.linkedin && (
            <a href={site.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={16} /> LinkedIn
            </a>
          )}
          {site.github && (
            <a href={site.github} target="_blank" rel="noreferrer">
              <Github size={16} /> GitHub
            </a>
          )}
        </div>
      </div>

      <div className="hero-visual" aria-label="Abstract network infrastructure visualization">
        <div className="visual-glow" />
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <div className="network-core">
          <Network size={39} />
          <span>NETWORK<br />CORE</span>
        </div>
        <div className="node node-a">
          <Workflow />
          <span>ROUTING</span>
        </div>
        <div className="node node-b">
          <Shield />
          <span>SECURITY</span>
        </div>
        <div className="node node-c">
          <Network />
          <span>CONNECTIVITY</span>
        </div>
        <div className="visual-caption">
          <span className="status-dot" /> SYSTEMS THINKING · END-TO-END ENGINEERING
        </div>
      </div>

      <Link href="#about" className="scroll-cue">
        <ArrowDown size={15} /> SCROLL TO EXPLORE
      </Link>
    </section>
  );
}
