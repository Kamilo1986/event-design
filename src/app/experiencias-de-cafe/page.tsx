
import type { Metadata } from "next";

import CoffeeHero from "@/components/CoffeeHero/CoffeeHero";
import CoffeeExperiences from "@/components/CoffeeExperiences/CoffeeExperiences";
import CoffeeQRExperience from "@/components/CoffeeQRExperience/CoffeeQRExperience";
import CoffeeGallery from "@/components/CoffeeGallery/CoffeeGallery";
import CoffeeCTA from "@/components/CoffeeCTA/CoffeeCTA";

import styles from "./page.module.css";

const BASE_URL = "https://eventdesign.com.co";

export const metadata: Metadata = {
  title: "Experiencias de Café en Bogotá | Event Design",

  description:
    "Creamos experiencias de café para eventos corporativos y sociales en Bogotá. Estaciones de café, barismo en vivo, catas especializadas y experiencias cafeteras para marcas y celebraciones.",

  alternates: {
    canonical: `${BASE_URL}/experiencias-de-cafe`,
  },

  openGraph: {
    type: "website",
    locale: "es_CO",
    url: `${BASE_URL}/experiencias-de-cafe`,
    siteName: "Event Design",
    title: "Experiencias de Café | Event Design",
    description:
      "Descubre nuestras estaciones de café, barismo en vivo y experiencias cafeteras diseñadas para eventos y celebraciones.",
    images: [
      {
        url: "/coffee/coffee-hero.webp",
        alt: "Experiencias de café y estaciones especializadas de Event Design",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Experiencias de Café en Bogotá | Event Design",
    description:
      "Estaciones de café, barismo en vivo y experiencias cafeteras para eventos corporativos y sociales.",
    images: ["/coffee/coffee-hero.webp"],
  },
};

export default function CoffeePage() {
  return (
    <main className={styles.page}>
      <CoffeeHero />

      <CoffeeExperiences />

      <CoffeeQRExperience />

      <CoffeeGallery />

      <CoffeeCTA />
    </main>
  );
}
