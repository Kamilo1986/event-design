
import type { Metadata } from "next";

import QuoteHero from "@/components/QuoteHero/QuoteHero";
import QuoteForm from "@/components/QuoteForm/QuoteForm";

import styles from "./page.module.css";

const BASE_URL = "https://eventdesign.com.co";

export const metadata: Metadata = {
  title: "Cotizar Eventos en Bogotá | Event Design",

  description:
    "Solicita una cotización para tu próximo evento. En Event Design diseñamos y producimos eventos corporativos, experiencias gastronómicas, café y bodas con propuestas personalizadas.",

  alternates: {
    canonical: `${BASE_URL}/cotizar-evento`,
  },

  openGraph: {
    type: "website",
    locale: "es_CO",
    url: `${BASE_URL}/cotizar-evento`,
    siteName: "Event Design",
    title: "Cotiza tu Evento | Event Design",
    description:
      "Cuéntanos tu idea y recibe una propuesta personalizada para diseñar y producir un evento extraordinario.",
    images: [
      {
        url: "/images/og-event-design.jpg",
        alt: "Event Design - Cotización y producción de eventos",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Cotizar Eventos | Event Design",
    description:
      "Solicita una propuesta personalizada para tu próximo evento con Event Design.",
    images: ["/images/og-event-design.jpg"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function QuotePage() {
  return (
    <main className={styles.page}>
      <QuoteHero />

      <QuoteForm />
    </main>
  );
}
