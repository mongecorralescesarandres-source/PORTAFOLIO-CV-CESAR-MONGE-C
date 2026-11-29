"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  ["About", "#about"], ["Experience", "#experience"], ["Skills", "#skills"],
  ["Projects", "#projects"], ["Labs", "#labs"], ["Blog", "/blog"], ["Contact", "#contact"]
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav-wrap">
      <nav className="container nav">
        <Link href="/" className="brand" aria-label="César Monge home">
          <span className="brand-mark">CM</span>
          <span>CÉSAR MONGE<span className="brand-dot">.</span></span>
        </Link>
        <div className="desktop-links">
          {links.map(([label, href]) => <Link key={label} href={href}>{label}</Link>)}
        </div>
        <Link href="#contact" className="nav-cta" style={{ borderColor: "#00e676", color: "#00e676" }}>
          CONTACT ME <ArrowUpRight size={15}/>
        </Link>
        <button className="mobile-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}>
          {open ? <X/> : <Menu/>}
        </button>
      </nav>
      {open && <div className="mobile-menu container">
        {links.map(([label, href]) => <Link key={label} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
      </div>}
    </header>
  );
}
