import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/manrope";
import "@fontsource-variable/newsreader";
import "@fontsource-variable/newsreader/wght-italic.css";
import { MotionStage } from "@/components/motion-stage";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { dhanyashreeAnantam } from "@/lib/residences";
import "./globals.css";
import "./footer.css";
import "./visuals.css";
import "./inventory.css";
import "./home.css";
import "./motion.css";

const description =
  "Explore Dhanyashree Homes in South Delhi. Visit Sunrise Manor in Vasant Kunj or view the upcoming Dhanyashree Anantam project in Shantikunj.";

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
    images: [{ url: dhanyashreeAnantam.photos[0].src, alt: dhanyashreeAnantam.photos[0].alt }],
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
