import type React from "react";
import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";

import "./globals.css";
import { SITE_CONFIG, THERAPIST_INFO, SEO_KEYWORDS, SERVICES } from "@/lib/constants";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
  preload: true,
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
  preload: true,
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAFAF8" },
    { media: "(prefers-color-scheme: dark)", color: "#1A2526" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: SITE_CONFIG.title,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: SEO_KEYWORDS as unknown as string[],
  authors: [{ name: `${THERAPIST_INFO.name}, ${THERAPIST_INFO.credentials}` }],
  creator: THERAPIST_INFO.name,
  publisher: SITE_CONFIG.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    images: [
      {
        url: SITE_CONFIG.ogImage,
        width: 1200,
        height: 630,
        alt: `${THERAPIST_INFO.name} - Licensed Psychologist in ${THERAPIST_INFO.contact.address.city}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    images: [SITE_CONFIG.ogImage],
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
  alternates: {
    canonical: SITE_CONFIG.url,
  },
  // icons: {
  //   icon: [
  //     { url: "/favicon.ico", sizes: "any" },
  //     { url: "/icon.svg", type: "image/svg+xml" },
  //   ],
  //   apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  // },
  manifest: "/site.webmanifest",
  category: "health",
};

// JSON-LD Structured Data
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": `${SITE_CONFIG.url}/#business`,
      name: SITE_CONFIG.name,
      description: SITE_CONFIG.description,
      url: SITE_CONFIG.url,
      telephone: THERAPIST_INFO.contact.phone,
      email: THERAPIST_INFO.contact.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: THERAPIST_INFO.contact.address.street,
        addressLocality: THERAPIST_INFO.contact.address.city,
        addressRegion: THERAPIST_INFO.contact.address.state,
        postalCode: THERAPIST_INFO.contact.address.zip,
        addressCountry: "US",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 34.0195,
        longitude: -118.4912,
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
          opens: "09:00",
          closes: "19:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: "Friday",
          opens: "09:00",
          closes: "15:00",
        },
      ],
      priceRange: "$$",
      image: `${SITE_CONFIG.url}/images/dr-maya-hero.jpg`,
    },
    {
      "@type": "Person",
      "@id": `${SITE_CONFIG.url}/#person`,
      name: THERAPIST_INFO.name,
      jobTitle: THERAPIST_INFO.title,
      description: THERAPIST_INFO.bio.short,
      image: `${SITE_CONFIG.url}/images/dr-maya-hero.jpg`,
      url: SITE_CONFIG.url,
      worksFor: {
        "@id": `${SITE_CONFIG.url}/#business`,
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_CONFIG.url}/#website`,
      url: SITE_CONFIG.url,
      name: SITE_CONFIG.name,
      description: SITE_CONFIG.description,
      publisher: {
        "@id": `${SITE_CONFIG.url}/#person`,
      },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_CONFIG.url}/#service`,
      name: "Therapy Services",
      provider: {
        "@id": `${SITE_CONFIG.url}/#person`,
      },
      serviceType: SERVICES.map(s => s.title),
      areaServed: [
        {
          "@type": "City",
          name: THERAPIST_INFO.contact.address.city,
          containedInPlace: {
            "@type": "State",
            name: "California",
          },
        },
        {
          "@type": "State",
          name: "California",
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://va.vercel-scripts.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">
        {children}
        {/* <Analytics /> */}
      </body>
    </html>
  );
}
