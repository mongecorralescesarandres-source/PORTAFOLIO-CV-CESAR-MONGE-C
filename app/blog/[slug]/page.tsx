import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts } from "@/lib/content";
export function generateStaticParams() { return posts.map((post) => ({ slug: post.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const post = posts.find((item) => item.slug === slug);
  return post ? { title: post.title, description: post.excerpt, openGraph: { title: post.title, description: post.excerpt, type: "article" } } : {};
}
export default async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const post = posts.find((item) => item.slug === slug);
  if (!post) notFound();
  return <article className="article container page-top"><Link href="/blog" className="back-link">← All articles</Link><div className="blog-meta"><span>{post.category}</span><span>{post.readTime}</span><span>{post.date}</span></div><h1>{post.title}</h1><p className="article-lead">{post.excerpt}</p><div className="article-body">{post.content.map((paragraph, i) => <p key={i}>{paragraph}</p>)}</div><div className="article-disclaimer">Technical notes are educational. Always validate procedures against current vendor documentation, platform compatibility and approved change controls.</div></article>;
}
