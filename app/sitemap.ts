import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { posts } from "@/lib/content";
export default function sitemap(): MetadataRoute.Sitemap {
 const staticRoutes = ["", "/blog", "/resume"].map((route) => ({ url: `${site.url}${route}`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: route === "" ? 1 : 0.7 }));
 const blogRoutes = posts.map((post) => ({ url: `${site.url}/blog/${post.slug}`, lastModified: new Date(post.date), changeFrequency: "yearly" as const, priority: 0.6 }));
 return [...staticRoutes, ...blogRoutes];
}
