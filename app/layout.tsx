import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "César Monge | Network & Security Engineer", template: "%s | César Monge" },
  description: site.description,
  applicationName: "César Monge — Network & Security Engineering",
  keywords: [
    "Network Engineer", "Security Engineer", "Cisco Engineer", "Network Security Specialist",
    "NOC Engineer", "Routing and Switching", "BGP", "OSPF", "MPLS", "SD-WAN",
    "Telecommunications Engineer", "Firewall Engineer", "Costa Rica"
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  openGraph: {
    type: "website", locale: "en_US", url: site.url,
    siteName: site.name, title: "César Monge | Network & Security Engineer",
    description: site.description
  },
  twitter: { card: "summary_large_image", title: "César Monge | Network & Security Engineer", description: site.description },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Navbar/><main>{children}</main><Footer/></body></html>;
}
