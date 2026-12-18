
import type { Metadata } from "next";
import Link from "next/link";

import Hero from "@/components/Hero/Hero";
import ClientLogos from "@/components/ClientLogos/ClientLogos";
import Services from "@/components/Services/Services";
import ServiceCards from "@/components/ServiceCards/ServiceCards";
import VideoSection from "@/components/VideoSection/VideoSection";
import About from "@/components/About/About";
import QRBanner from "@/components/QRBanner/QRBanner";
import ContactForm from "@/components/ContactForm/ContactForm";

const BASE_URL = "https://eventdesign.com.co";

export const metadata: Metadata = {
  title: "Event Design | Diseño y Producción Integral de Eventos",

  description:
    "En Event Design diseñamos y producimos experiencias extraordinarias para marcas y personas. Eventos corporativos, experiencias gastronómicas, café y bodas en Bogotá.",

  alternates: {
    canonical: BASE_URL,
  },

  keywords: [
    "Event Design",
    "producción integral de eventos",
    "diseño de experiencias",
    "organización de eventos en Bogotá",
    "eventos para marcas",
    "experiencias gastronómicas",
    "catering para eventos",
    "eventos corporativos",
    "experiencias de café",
    "diseño de bodas",
  ],

  openGraph: {
    type: "website",
    locale: "es_CO",
    url: BASE_URL,
    siteName: "Event Design",
    title: "Event Design | Diseño y Producción Integral de Eventos",
    description:
      "Creamos experiencias extraordinarias a través del diseño, la gastronomía y la producción integral de eventos.",
    images: [
      {
        url: "/images/og-event-design.jpg",
        width: 1200,
        height: 630,
        alt: "Event Design - Diseño y producción integral de experiencias",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Event Design | Diseño y Producción de Eventos",
    description:
      "Diseñamos experiencias corporativas, gastronómicas, de café y bodas en Bogotá.",
    images: ["/images/og-event-design.jpg"],
  },
};

export default function Home() {
  return (
    <main>
      <Hero />
      <ClientLogos />
      <Services />
      <ServiceCards />
      <VideoSection />
      <About />
      <QRBanner />
      <ContactForm />

      {/* Enlaces institucionales y legales visibles desde la portada */}
      <section
        aria-label="Información institucional y legal"
        style={{
          padding: "22px 25px",
          background: "#f7f8f3",
          borderTop: "1px solid #e5e9dc",
        }}
      >
        <nav
          aria-label="Enlaces institucionales y legales"
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px 28px",
            maxWidth: "1180px",
            margin: "0 auto",
          }}
        >
          <Link
            href="/nosotros"
            style={{
              color: "#354b13",
              fontSize: "12px",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            Conoce más sobre nosotros
          </Link>

          <Link
            href="/terminos-y-condiciones"
            style={{
              color: "#354b13",
              fontSize: "12px",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            Términos y condiciones
          </Link>

          <Link
            href="/politica-de-tratamiento-de-datos"
            style={{
              color: "#354b13",
              fontSize: "12px",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            Política de tratamiento de datos
          </Link>
        </nav>
      </section>
    </main>
  );
}
