
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

import CorporateEventTypes from "@/components/CorporateEventTypes/CorporateEventTypes";
import CorporateProduction from "@/components/CorporateProduction/CorporateProduction";
import CorporateGallery from "@/components/CorporateGallery/CorporateGallery";
import CorporateCTA from "@/components/CorporateCTA/CorporateCTA";

const BASE_URL = "https://eventdesign.com.co";

export const metadata: Metadata = {
  title: "Eventos Corporativos en Bogotá | Event Design",
  description:
    "Organizamos y producimos eventos corporativos en Bogotá. Diseñamos experiencias empresariales, convenciones, lanzamientos, networking y eventos de marca.",
  alternates: {
    canonical: `${BASE_URL}/eventos-corporativos`,
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: `${BASE_URL}/eventos-corporativos`,
    siteName: "Event Design",
    title: "Eventos Corporativos en Bogotá | Event Design",
    description:
      "Diseño, organización y producción integral de eventos corporativos y experiencias empresariales en Bogotá.",
    images: [
      {
        url: "/events/hero-6.jpeg",
        width: 1200,
        height: 630,
        alt: "Producción de eventos corporativos de Event Design",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Eventos Corporativos en Bogotá | Event Design",
    description:
      "Diseñamos y producimos experiencias empresariales, convenciones y eventos de marca en Bogotá.",
    images: ["/events/hero-6.jpeg"],
  },
};

export default function EventosCorporativosPage() {
  return (
    <main className={styles.page}>
      {/* 01. HERO CORPORATIVO */}

      <section className={styles.hero}>
        <Image
          src="/events/hero-6.jpeg"
          alt="Producción y diseño de eventos corporativos de Event Design"
          fill
          priority
          sizes="100vw"
          className={styles.heroImage}
        />

        <div className={styles.overlay} />

        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>
            EVENT DESIGN · EVENTOS CORPORATIVOS
          </span>

          <h1 className={styles.title}>
            Diseñamos experiencias que conectan{" "}
            <span>marcas y personas.</span>
          </h1>

          <p className={styles.description}>
            Creamos, diseñamos y producimos experiencias empresariales
            que comunican, inspiran y generan conexiones memorables.
            Cada evento es una oportunidad para transmitir la esencia
            de tu marca.
          </p>

          <div className={styles.actions}>
            <Link
              href="/cotizar-evento"
              className={styles.primaryButton}
            >
              Cotiza tu evento
              <span aria-hidden="true">→</span>
            </Link>

            <a
              href="#servicios-corporativos"
              className={styles.secondaryButton}
            >
              Descubre nuestros servicios
            </a>
          </div>
        </div>

        <div className={styles.heroFooter}>
          <span>DISEÑO</span>
          <span className={styles.footerLine} />
          <span>PRODUCCIÓN</span>
          <span className={styles.footerLine} />
          <span>EXPERIENCIAS</span>
        </div>
      </section>

      {/* 02. PRESENTACIÓN DEL SERVICIO */}

      <section
        id="servicios-corporativos"
        className={styles.introSection}
      >
        <div className={styles.introContainer}>
          <div className={styles.introContent}>
            <span className={styles.sectionEyebrow}>
              EXPERIENCIAS EMPRESARIALES
            </span>

            <h2 className={styles.introTitle}>
              Cada evento es una oportunidad para{" "}
              <span>conectar e inspirar.</span>
            </h2>

            <p className={styles.introDescription}>
              En Event Design transformamos las ideas de las marcas
              en experiencias empresariales memorables. Diseñamos
              propuestas que integran creatividad, planeación,
              gastronomía y producción para crear encuentros con
              identidad propia.
            </p>

            <p className={styles.introDescription}>
              Acompañamos cada etapa del evento, desde la conceptualización
              hasta su ejecución, cuidando los detalles para ofrecer
              experiencias coherentes con los objetivos y la esencia
              de cada empresa.
            </p>

            <Link
              href="/cotizar-evento"
              className={styles.introLink}
            >
              Hablemos de tu próximo evento
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className={styles.introVisual}>
            <div className={styles.introImageWrapper}>
              <Image
                src="/events/hero-5.jpeg"
                alt="Experiencias y producción de eventos empresariales"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className={styles.introImage}
              />
            </div>

            <div className={styles.visualLabel}>
              <span className={styles.visualLabelNumber}>
                EVENT DESIGN
              </span>

              <span className={styles.visualLabelText}>
                Experiencias diseñadas para cada ocasión.
              </span>
            </div>
          </div>
        </div>

        {/* PILARES DE SERVICIO */}

        <div className={styles.pillars}>
          <article className={styles.pillar}>
            <span className={styles.pillarNumber}>01</span>
            <h3>Diseño creativo</h3>
            <p>
              Conceptualizamos experiencias alineadas con la identidad
              y los objetivos de cada marca.
            </p>
          </article>

          <article className={styles.pillar}>
            <span className={styles.pillarNumber}>02</span>
            <h3>Planeación estratégica</h3>
            <p>
              Organizamos cada detalle para desarrollar eventos
              estructurados y coherentes.
            </p>
          </article>

          <article className={styles.pillar}>
            <span className={styles.pillarNumber}>03</span>
            <h3>Producción integral</h3>
            <p>
              Coordinamos los elementos necesarios para llevar cada
              experiencia a la realidad.
            </p>
          </article>
        </div>
      </section>

      <CorporateEventTypes />

      <CorporateProduction />

      <CorporateGallery />

      <CorporateCTA />
    </main>
  );
}
