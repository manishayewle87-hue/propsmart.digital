import "./globals.css";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import ScrollProgressBar from "./components/ScrollProgressBar";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import StickyCTA from "./components/StickyCTA";
import BackToTop from "./components/BackToTop";
import CustomCursor from "./components/CustomCursor";
import LenisProvider from "./components/LenisProvider";
import Preloader from "./components/Preloader";
import { GoogleAnalytics } from "@next/third-parties/google";
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://propsmart.in"),
  title: {
    default: "PROPSMART Realty | Top Real Estate Sales Mandate Company in Pune",
    template: "%s | PROPSMART Realty Pune",
  },
  description:
    "India's premier B2B real estate mandate partner. We drive exclusive property sales mandates for top developers across the Pune real estate market using our SalesOS™ platform.",
  keywords: [
    "real estate sales mandate Pune",
    "sole selling partner Pune",
    "top real estate mandate company in Pune",
    "real estate sole selling mandate Pune",
    "Pune real estate market",
    "exclusive property sales mandate Pune",
    "top sole selling agency Pune",
    "property sole selling partner Pune",
    "developer sole selling mandate Pune",
    "real estate sales partner Pune",
    "B2B real estate Pune"
  ],
  authors: [{ name: "PROPSMART Realty" }],
  creator: "PROPSMART Realty",
  robots: "index, follow",
  openGraph: {
    type: "website",
    url: "https://propsmart.in",
    title: "PROPSMART – Top Real Estate Sales Mandate Company in Pune",
    description:
      "Not a broker. Not a portal. A strategic B2B enterprise real estate sales engine maximizing developer ROI across the Pune real estate market.",
    siteName: "PROPSMART Realty",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "PROPSMART Realty – Pune Real Estate Mandate Partner",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "PROPSMART – India's Premier Real Estate Sales Mandate Partner",
    description:
      "Not a broker. Not a portal. A strategic B2B enterprise real estate sales engine for India's top developers.",
    images: ["/og-image.jpg"],
  },
};

const schemaOrg = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://propsmart.in/#organization",
      name: "PROPSMART Realty",
      url: "https://propsmart.in",
      logo: {
        "@type": "ImageObject",
        url: "https://propsmart.in/logo.png",
      },
      description:
        "India's premier B2B real estate sales mandate partner, delivering technology-led sales execution for top developers.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Pune",
        addressRegion: "Maharashtra",
        addressCountry: "IN",
      },
      areaServed: "IN",
      sameAs: [
        "https://www.linkedin.com/company/propsmart-realty",
        "https://twitter.com/propsmartrealty",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://propsmart.in/#website",
      url: "https://propsmart.in",
      name: "PROPSMART Realty",
      publisher: { "@id": "https://propsmart.in/#organization" },
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is a real estate sales mandate?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A real estate sales mandate is an exclusive agreement where PROPSMART takes full responsibility for selling a developer's inventory — providing dedicated teams, technology, and strategy to drive sales outcomes.",
          },
        },
        {
          "@type": "Question",
          name: "In which cities does PROPSMART operate?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "PROPSMART operates across 15+ cities in India including Mumbai, Pune, Bengaluru, Hyderabad, Delhi NCR, and Chennai.",
          },
        },
        {
          "@type": "Question",
          name: "How is PROPSMART different from a regular broker?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Unlike brokers, PROPSMART signs an exclusive mandate and takes full ownership of sales outcomes — deploying dedicated teams, proprietary SalesOS™ technology, and data-driven strategies with zero sub-brokering.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0a0f2c" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="canonical" href="https://propsmart.in" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
        />
      </head>
      <body
        style={{
          margin: 0,
          padding: 0,
          background: "#0a0f2c",
          color: "#ffffff",
          fontFamily: "var(--font-inter), Inter, system-ui, sans-serif",
          overflowX: "hidden",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Custom cursor */}
        <CustomCursor />
        {/* Global Preloader */}
        <Preloader />
        {/* Smooth scroll */}
        <LenisProvider>
          {/* Global overlay widgets */}
          <ScrollProgressBar />
          <FloatingWhatsApp />
          <StickyCTA />
          <BackToTop />

          <NavBar />
          <main style={{ flex: 1 }}>{children}</main>
          <Footer />
        </LenisProvider>
        
        {/* Analytics Integration */}
        <GoogleAnalytics gaId="G-XYZ123456" />
      </body>
    </html>
  );
}
