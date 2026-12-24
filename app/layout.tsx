import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Le Didot des affiches et des maisons parisiennes, et une linéale géométrique des années 1920. La page hackathon a ses propres polices.
// Les fichiers sont dans le dépôt : la construction du site ne dépend pas de Google Fonts.
const bodoni = localFont({ src: "./fontes/bodoni-moda.woff2", weight: "400 900", display: "swap", variable: "--font-bodoni", adjustFontFallback: "Times New Roman" });
const jost = localFont({ src: "./fontes/jost.woff2", weight: "100 900", display: "swap", variable: "--font-jost" });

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
  startDate: "2027-03-01T09:00:00+01:00",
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
    <html lang="fr" className={`${bodoni.variable} ${jost.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
