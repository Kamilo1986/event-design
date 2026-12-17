
import type { Metadata } from "next";

import WeddingHero from "@/components/WeddingHero/WeddingHero";
import WeddingExperiences from "@/components/WeddingExperiences/WeddingExperiences";
import WeddingGallery from "@/components/WeddingGallery/WeddingGallery";
import WeddingGastronomyCarousel from "@/components/WeddingGastronomyCarousel/WeddingGastronomyCarousel";
import WeddingCTA from "@/components/WeddingCTA/WeddingCTA";

import styles from "./page.module.css";

const BASE_URL = "https://eventdesign.com.co";

export const metadata: Metadata = {
  title: "Organización y Diseño de Bodas en Bogotá | Event Design",

  description:
    "Diseñamos y organizamos bodas personalizadas en Bogotá. Creamos experiencias únicas con decoración, ambientación, gastronomía y producción integral para celebrar cada historia de amor.",

  alternates: {
    canonical: `${BASE_URL}/event-wedding`,
  },

  openGraph: {
    type: "website",
    locale: "es_CO",
    url: `${BASE_URL}/event-wedding`,
    siteName: "Event Design",
    title: "Diseño y Organización de Bodas | Event Design",
    description:
      "Diseñamos bodas extraordinarias con decoración, experiencias gastronómicas y producción integral. Cada celebración cuenta una historia única.",
    images: [
      {
        url: "/wedding/wedding-hero3.webp",
        alt: "Diseño y ambientación de bodas de Event Design",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Organización y Diseño de Bodas | Event Design",
    description:
      "Bodas personalizadas con decoración, gastronomía y producción integral en Bogotá.",
    images: ["/wedding/wedding-hero3.webp"],
  },
};

export default function WeddingPage() {
  return (
    <main className={styles.page}>
      <WeddingHero />

      <WeddingExperiences />

      <WeddingGallery />

      <WeddingGastronomyCarousel />

      <WeddingCTA />
    </main>
  );
}
