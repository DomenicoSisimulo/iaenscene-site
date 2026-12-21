import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap", weight: ["400", "500", "600", "700"], variable: "--font-inter" });
const playfair = Playfair_Display({ subsets: ["latin"], display: "swap", weight: ["400", "600", "700"], variable: "--font-playfair" });

export const metadata: Metadata = {
  title: "Journée de l'IA et de l'innovation · 1er mars 2027 · Théâtre de Paris",
  description: "Hackathon, rencontres B2B et table ronde IA au Théâtre de Paris, le lundi 1er mars 2027. Une journée où entreprises et élèves ingénieurs se rencontrent.",
  metadataBase: new URL("https://iaenscene.com"),
  openGraph: {
    title: "Journée de l'IA et de l'innovation · 1er mars 2027 · Théâtre de Paris",
    description: "Hackathon, rencontres B2B et table ronde IA au Théâtre de Paris, le lundi 1er mars 2027. Une journée où entreprises et élèves ingénieurs se rencontrent.",
    locale: "fr_FR",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Journée de l'IA et de l'innovation 2027" }],
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: "Journée de l'IA et de l'innovation",
  startDate: "2027-03-01T09:30:00+01:00",
  endDate: "2027-03-01T18:30:00+01:00",
  location: {
    "@type": "Place",
    name: "Théâtre de Paris",
    address: {
      "@type": "PostalAddress",
      streetAddress: "15 rue Blanche",
      addressLocality: "Paris",
      postalCode: "75009",
      addressCountry: "FR",
    },
  },
  organizer: {
    "@type": "Organization",
    name: "Union des élèves de l'IMT",
    url: "https://iaenscene.com",
  },
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
