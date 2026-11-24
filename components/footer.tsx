import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { site } from "@/lib/site";
export function Footer() {
  return <footer className="footer"><div className="container footer-inner">
    <div><Link href="/" className="brand"><span className="brand-mark">CM</span><span>CÉSAR MONGE<span className="brand-dot">.</span></span></Link><p>Network engineering. Security mindset. Continuous learning.</p></div>
    <a href={`mailto:${site.email}`} className="footer-contact"><Mail size={16}/> Get in touch <ArrowUpRight size={15}/></a>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span><span>Built for the networked world.</span></div>
  </div></footer>;
}
