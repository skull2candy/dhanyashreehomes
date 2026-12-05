import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/manrope";
import "@fontsource-variable/newsreader";
import "@fontsource-variable/newsreader/wght-italic.css";
import { MotionStage } from "@/components/motion-stage";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";
import "./footer.css";
import "./visuals.css";
import "./motion.css";

const description =
  "Find apartments and independent floors by Dhanyashree Homes in Chattarpur, Vasant Kunj and Shantikunj. Explore the portfolio and arrange a private site visit.";

export const metadata: Metadata = {
  metadataBase: new URL("https://dhanyashreehomes.com"),
  title: {
    default: "Dhanyashree Homes | Residences in South Delhi",
    template: "%s | Dhanyashree Homes",
  },
  description,
  icons: { icon: "/images/logo.jpeg" },
  openGraph: {
    type: "website",
    siteName: "Dhanyashree Homes",
    title: "Dhanyashree Homes | Residences in South Delhi",
    description,
    images: [{ url: "/images/hero.webp", alt: "Illustrative South Delhi residence in a landscaped garden" }],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        <MotionStage>{children}</MotionStage>
        <SiteFooter />
      </body>
    </html>
  );
}
