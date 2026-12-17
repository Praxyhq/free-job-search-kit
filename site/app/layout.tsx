import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer, Header } from "@/components/Chrome";
import { BASE, site } from "@/lib/data";
import "./globals.css";

const outfit = localFont({ src: "./fonts/outfit-latin.woff2", variable: "--font-outfit", weight: "100 900", display: "swap" });

const title = "Free job search kit: CV, tracker, interview and offer templates you can run in Claude or ChatGPT";
const description =
  "Ten free job search kits from Praxy: printable PDFs, spreadsheet templates and ready prompts that run each kit in Claude or ChatGPT with live jobs. No sign-up, CC BY 4.0.";

export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title: { default: title, template: "%s | Praxy" },
  description,
  icons: { icon: `${BASE}/icon.png` },
  // Absolute: a relative "/" renders the base with a trailing slash, which 308s.
  alternates: { canonical: site.siteUrl },
  openGraph: { type: "website", siteName: "Praxy", title, description, images: ["/banner.png"] },
  twitter: { card: "summary_large_image", title, description, images: ["/banner.png"] },
};

export const viewport: Viewport = { themeColor: "#f7f9ff" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={outfit.variable}>
      <body className="font-sans antialiased">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
