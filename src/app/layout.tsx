import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./theatre.css";

// Le couple des affiches de théâtre imprimées : une didone pour les titres, une linéale Franklin pour le reste.
// Les fichiers sont dans le dépôt : la construction du site ne dépend pas de Google Fonts.
const titres = localFont({
  src: "./polices/oranienbaum.woff2",
  variable: "--font-titres",
  display: "swap",
  weight: "400",
  adjustFontFallback: "Times New Roman",
});

const texte = localFont({
  src: "./polices/libre-franklin.woff2",
  variable: "--font-texte",
  display: "swap",
  weight: "100 900",
});

// Les lettres accentuées hors du français (le Ş de Şerîfî, par exemple), dans la même police. Téléchargées seulement si la page en contient.
const texteExt = localFont({
  src: "./polices/libre-franklin-ext.woff2",
  variable: "--font-texte-ext",
  display: "swap",
  weight: "100 900",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0100-0151, U+0154-02BA, U+1E00-1E9F, U+1EF2-1EFF" }],
});

const TITRE = "TEDxIMT Paris 2027 | What Connects Us";

export const metadata: Metadata = {
  title: { default: TITRE, template: "%s | TEDxIMT Paris" },
  description:
    "TEDxIMT Paris, le 1er mars 2027 au Théâtre de Paris : une soirée de talks autour du thème What Connects Us, organisée de manière indépendante par des élèves des écoles du réseau des Mines et des Télécoms.",
  keywords: [
    "TEDx",
    "TEDx Paris",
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
    title: TITRE,
    description:
      "TEDxIMT Paris, le 1er mars 2027 au Théâtre de Paris : une soirée de talks autour du thème What Connects Us, organisée de manière indépendante par des élèves des écoles du réseau des Mines et des Télécoms.",
    url: "https://tedximtparis.com",
    siteName: "TEDxIMT Paris",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITRE,
    description:
      "TEDxIMT Paris, le 1er mars 2027 au Théâtre de Paris : une soirée de talks autour du thème What Connects Us, organisée de manière indépendante par des élèves des écoles du réseau des Mines et des Télécoms.",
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
  name: "TEDxIMT Paris",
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
    name: "TEDxIMT Paris",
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
    <html lang="fr" className={`${titres.variable} ${texte.variable} ${texteExt.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48" />
        <link rel="icon" href="/favicon.png" type="image/png" sizes="192x192" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
