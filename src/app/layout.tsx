import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import NuclearAtmosphere from "@/components/NuclearAtmosphere";
import { ScrollProgress } from "@/components/MotionElements";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-cormorant",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "TEDxIMT Paris 2027 — What Connects Us",
  description:
    "TEDxIMT Paris, le 1er mars 2027 au Théâtre de Paris : une soirée de talks autour du thème What Connects Us, organisée de manière indépendante par des élèves des écoles du réseau des Mines et des Télécoms.",
  keywords: [
    "TEDx",
    "TEDx Paris",
    "TEDx IMT",
    "TEDxIMT Paris",
    "conference",
    "innovation",
    "ideas",
  ],
  authors: [{ name: "TEDxIMT Paris Team" }],
  creator: "TEDxIMT Paris",
  publisher: "TEDxIMT Paris",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://tedximtparis.com"),
  openGraph: {
    title: "TEDxIMT Paris 2027 — What Connects Us",
    description:
      "TEDxIMT Paris, le 1er mars 2027 au Théâtre de Paris : une soirée de talks autour du thème What Connects Us, organisée de manière indépendante par des élèves des écoles du réseau des Mines et des Télécoms.",
    url: "https://tedximtparis.com",
    siteName: "TEDxIMT Paris",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "TEDxIMT Paris 2027",
      },
    ],
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TEDxIMT Paris 2027 — What Connects Us",
    description:
      "TEDxIMT Paris, le 1er mars 2027 au Théâtre de Paris : une soirée de talks autour du thème What Connects Us, organisée de manière indépendante par des élèves des écoles du réseau des Mines et des Télécoms.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: "TEDx IMT Paris",
  startDate: "2027-03-01T19:00:00+01:00",
  endDate: "2027-03-01T22:00:00+01:00",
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
    name: "TEDx IMT Paris",
    url: "https://tedximtparis.com",
  },
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <link rel="icon" href="/favicon.png" type="image/png" sizes="any" />
        <link rel="apple-touch-icon" href="/favicon.png" />
      </head>
      <body className="font-sans antialiased text-white min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <NuclearAtmosphere />
        <ScrollProgress />
        <div className="relative z-10 min-h-screen">{children}</div>
      </body>
    </html>
  );
}
