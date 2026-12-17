
import type { Metadata } from "next";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import WhatsappButton from "@/components/WhatsappButton/WhatsappButton";
import "./globals.css";

const BASE_URL = "https://eventdesign.com.co";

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
        <Navbar />

        {children}

        <Footer />
        <WhatsappButton />
      </body>
    </html>
  );
}
