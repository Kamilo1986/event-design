import type { Metadata } from "next";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import WhatsappButton from "@/components/WhatsappButton/WhatsappButton";
import WebMCPTools from "@/components/WebMCPTools/WebMCPTools";
import "./globals.css";

const BASE_URL = "https://eventdesign.com.co";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${BASE_URL}/#organization`,
      name: "Event Design",
      url: BASE_URL,
      logo: `${BASE_URL}/logo/logo-event-design.png`,
      description:
        "Empresa dedicada al diseño, organización y producción integral de eventos corporativos, experiencias gastronómicas, experiencias de café y bodas en Bogotá, Colombia.",
      telephone: "+573151138422",
      email: "contacto@eventdesign.com.co",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Carrera 38A # 25-81",
        addressLocality: "Bogotá",
        addressRegion: "Bogotá D.C.",
        addressCountry: "CO",
      },
      sameAs: [
        "https://www.instagram.com/eventdesign.em",
        "https://www.facebook.com/share/14UjDR6DVdp/",
      ],
      areaServed: {
        "@type": "City",
        name: "Bogotá",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+573151138422",
        email: "contacto@eventdesign.com.co",
        contactType: "Cotizaciones",
        url: `${BASE_URL}/cotizar-evento`,
        availableLanguage: ["Spanish"],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${BASE_URL}/#website`,
      url: BASE_URL,
      name: "Event Design",
      publisher: {
        "@id": `${BASE_URL}/#organization`,
      },
      inLanguage: "es-CO",
    },
    {
      "@type": "WebPage",
      "@id": `${BASE_URL}/#webpage`,
      url: BASE_URL,
      name: "Event Design | Eventos corporativos, catering y bodas",
      isPartOf: {
        "@id": `${BASE_URL}/#website`,
      },
      about: {
        "@id": `${BASE_URL}/#organization`,
      },
      inLanguage: "es-CO",
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),

  title: {
    default: "Event Design | Eventos corporativos, catering y bodas",
    template: "%s | Event Design",
  },

  description:
    "Diseñamos y producimos eventos corporativos, experiencias gastronómicas, experiencias de café y bodas en Bogotá. Creamos momentos extraordinarios para marcas y personas.",

  applicationName: "Event Design",

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "es_CO",
    url: BASE_URL,
    siteName: "Event Design",
    title: "Event Design | Eventos y experiencias extraordinarias",
    description:
      "Diseño, organización y producción de eventos corporativos, experiencias gastronómicas, café y bodas en Bogotá.",
    images: [
      {
        url: "/images/og-event-design.jpg",
        width: 1200,
        height: 630,
        alt: "Event Design - Diseño y producción de eventos y experiencias",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Event Design | Eventos y experiencias",
    description:
      "Diseñamos eventos corporativos, experiencias gastronómicas, café y bodas en Bogotá.",
    images: ["/images/og-event-design.jpg"],
  },

  category: "Eventos y producción de experiencias",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" data-scroll-behavior="smooth">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />

        {/* Registro global de herramientas WebMCP */}
        <WebMCPTools />

        <Navbar />
        {children}
        <Footer />
        <WhatsappButton />
      </body>
    </html>
  );
}
