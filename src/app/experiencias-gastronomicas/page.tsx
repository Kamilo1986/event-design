
import type { Metadata } from "next";

import GastronomyHero from "@/components/GastronomyHero/GastronomyHero";
import GastronomyExperiences from "@/components/GastronomyExperiences/GastronomyExperiences";
import GastronomyGallery from "@/components/GastronomyGallery/GastronomyGallery";
import GastronomyCTA from "@/components/GastronomyCTA/GastronomyCTA";

const BASE_URL = "https://eventdesign.com.co";

export const metadata: Metadata = {
  title: "Experiencias Gastronómicas y Catering en Bogotá | Event Design",
  description:
    "Creamos experiencias gastronómicas para eventos corporativos y sociales en Bogotá. Catering premium, brunch, pasabocas, cocina internacional y coctelería para celebraciones memorables.",
  alternates: {
    canonical: `${BASE_URL}/experiencias-gastronomicas`,
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: `${BASE_URL}/experiencias-gastronomicas`,
    siteName: "Event Design",
    title: "Experiencias Gastronómicas | Event Design",
    description:
      "Descubre nuestras experiencias gastronómicas, catering premium, brunch, pasabocas y coctelería para eventos.",
    images: [
      {
        url: "/gastronomy/gallery/gastronomy-hero.webp",
        alt: "Experiencias gastronómicas y catering de Event Design",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Experiencias Gastronómicas | Event Design",
    description:
      "Experiencias gastronómicas, catering premium y propuestas culinarias para eventos en Bogotá.",
    images: ["/gastronomy/gallery/gastronomy-hero.webp"],
  },
};

export default function GastronomyPage() {
  return (
    <main>
      <GastronomyHero />

      <GastronomyExperiences />

      <GastronomyGallery />

      <GastronomyCTA />
    </main>
  );
}
