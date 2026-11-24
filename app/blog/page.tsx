import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { posts } from "@/lib/content";
export const metadata: Metadata = { title: "Technical Blog", description: "Articles and field notes about network engineering, SD-WAN, fiber optics and NOC operations." };
export default function BlogPage() {
  return <section className="section container page-top"><span className="eyebrow">ENGINEERING JOURNAL</span><h1 className="page-title">Technical notes.<br/><em>Practical engineering.</em></h1><p className="page-intro">Field notes, technical explainers and lessons learned across network operations, infrastructure and security.</p><div className="blog-grid blog-grid-page">{posts.map((post) => <Link href={`/blog/${post.slug}`} className="blog-card" key={post.slug}><div className="blog-meta"><span>{post.category}</span><span>{post.readTime}</span></div><h3>{post.title}</h3><p>{post.excerpt}</p><span className="read-link">Read article <ArrowUpRight size={15}/></span></Link>)}</div></section>;
}
