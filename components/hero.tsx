import Link from "next/link";
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, Network, Shield, Workflow } from "lucide-react";
import { site } from "@/lib/site";

export function Hero() {
  return <section className="hero container">
    <div className="hero-copy">
      <div className="availability"><span className="status-dot"/> {site.availability}</div>
      <p className="hero-kicker">NETWORK ENGINEERING <span>×</span> SECURITY</p>
      <h1>Engineering reliable networks.<br/><em>Securing digital infrastructure.</em></h1>
      <p className="hero-lead">I&apos;m César, a Network &amp; Security Engineer with 15+ years of experience across telecommunications, network operations and enterprise infrastructure.</p>
      <div className="hero-actions">
        <Link className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></Link>
        <Link className="button button-ghost" href="/resume">View résumé <Download size={16}/></Link>
      </div>
      <div className="hero-social">
        {site.linkedin && <a href={site.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn</a>}
        {site.github && <a href={site.github} target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a>}
        <span><span className="location-pin"/> Costa Rica · Open to global opportunities</span>
      </div>
    </div>
    <div className="hero-visual" aria-label="Abstract network infrastructure visualization">
      <div className="visual-glow"/>
      <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
      <div className="network-core"><Network size={39}/><span>NETWORK<br/>CORE</span></div>
      <div className="node node-a"><Workflow/><span>ROUTING</span></div>
      <div className="node node-b"><Shield/><span>SECURITY</span></div>
      <div className="node node-c"><Network/><span>CONNECTIVITY</span></div>
      <div className="visual-caption"><span className="status-dot"/> SYSTEMS THINKING · END-TO-END ENGINEERING</div>
    </div>
    <Link href="#about" className="scroll-cue"><ArrowDown size={15}/> SCROLL TO EXPLORE</Link>
  </section>;
}
