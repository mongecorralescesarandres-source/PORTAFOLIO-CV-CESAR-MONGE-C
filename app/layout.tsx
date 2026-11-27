import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.shortName} | Network & Security Engineer`,
    template: `%s | ${site.shortName}`
  },
  description: site.description,
  applicationName: `${site.name} — Network & Security Engineering`,
  keywords: site.keywords,
  authors: [{ name: site.name }],
  creator: site.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: site.name,
    title: `${site.shortName} | Network & Security Engineer`,
    description: site.description
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.shortName} | Network & Security Engineer`,
    description: site.description
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
