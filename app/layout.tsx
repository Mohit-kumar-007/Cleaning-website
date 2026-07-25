import type { Metadata } from "next";
import { Fraunces, Work_Sans, IBM_Plex_Mono } from "next/font/google";
import ScrollReveal from "@/components/ScrollReveal";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz"],
});

const workSans = Work_Sans({
  variable: "--font-worksans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plexmono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const SITE_URL = "https://www.chamkeela.in";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Chamkeela — Home Cleaning Services in Jaipur | Fixed Pricing",
    template: "%s | Chamkeela",
  },
  description:
    "Book verified home cleaning professionals in Jaipur. Deep cleaning, bathroom & kitchen cleaning, sofa & carpet cleaning, water tank cleaning — fixed prices, no site visit needed.",
  keywords: [
    "home cleaning Jaipur",
    "deep cleaning services Jaipur",
    "bathroom cleaning Jaipur",
    "sofa cleaning Jaipur",
    "water tank cleaning Jaipur",
    "cleaning services near me",
  ],
  openGraph: {
    title: "Chamkeela — Home Cleaning Services in Jaipur",
    description:
      "Verified professionals, fixed upfront pricing. Book home cleaning in Jaipur in two minutes.",
    url: SITE_URL,
    siteName: "Chamkeela",
    locale: "en_IN",
    type: "website",
  },
  alternates: {
    canonical: "/",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Chamkeela",
  description:
    "Home cleaning marketplace connecting customers in Jaipur with verified cleaning professionals at fixed, upfront prices.",
  areaServed: {
    "@type": "City",
    name: "Jaipur",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jaipur",
    addressRegion: "Rajasthan",
    addressCountry: "IN",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    reviewCount: "3000",
  },
  priceRange: "₹199–₹1999",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${workSans.variable} ${plexMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full antialiased">
        <ScrollReveal />
        {children}
      </body>
    </html>
  );
}
