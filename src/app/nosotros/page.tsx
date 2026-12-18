import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";

const BASE_URL = "https://eventdesign.com.co";

export const metadata: Metadata = {
  title: "Nosotros | Diseño y Producción de Eventos",
  description:
    "Conoce Event Design, empresa especializada en diseño y producción de eventos corporativos y experiencias gastronómicas en Bogotá.",
  alternates: {
    canonical: `${BASE_URL}/nosotros`,
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: `${BASE_URL}/nosotros`,
    siteName: "Event Design",
    title: "Nosotros | Event Design",
    description:
      "Diseñamos y producimos experiencias empresariales que conectan marcas y personas.",
    images: [
      {
        url: "/images/og-event-design.jpg",
        width: 1200,
        height: 630,
        alt: "Event Design - Diseño y producción de experiencias",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function AboutPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>CONOCE EVENT DESIGN</span>
          <h1>
            Diseñamos experiencias que conectan marcas y personas.
          </h1>
          <p>
            Estrategia, creatividad y producción integral para
            transformar ideas en experiencias memorables.
          </p>
          <Link href="/cotizar-evento" className={styles.primaryButton}>
            Diseñemos tu próximo evento <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className={styles.introduction}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>QUIÉNES SOMOS</span>
            <h2>Experiencias diseñadas con visión estratégica.</h2>
          </div>

          <div className={styles.introductionText}>
            <p>
              <strong>Event Design</strong> es una empresa especializada
              en producción de eventos y experiencias gastronómicas
              premium. Con más de 20 años de trayectoria, creamos
              proyectos que fortalecen marcas, generan posicionamiento
              y elevan la percepción de las compañías ante sus audiencias.
            </p>
            <p>
              Nuestro equipo combina estrategia, creatividad y ejecución
              operativa para producir eventos memorables. Desarrollamos
              proyectos empresariales, activaciones de marca,
              celebraciones corporativas y producciones de alto impacto.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.experience}>
        <div className={styles.container}>
          <div className={styles.experienceGrid}>
            <article className={styles.experienceCard}>
              <span className={styles.number}>20+</span>
              <h3>Años de trayectoria</h3>
              <p>
                Experiencia en el diseño y producción de eventos
                y experiencias empresariales.
              </p>
            </article>

            <article className={styles.experienceCard}>
              <span className={styles.number}>10.000+</span>
              <h3>Asistentes</h3>
              <p>
                Capacidad de atención superior a 10.000 asistentes
                en nuestras producciones.
              </p>
            </article>
          </div>
          <p className={styles.note}>
            Información basada en la presentación institucional de Event Design.
          </p>
        </div>
      </section>

      <section className={styles.principles}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>NUESTRA FORMA DE TRABAJAR</span>
            <h2>Más que eventos, experiencias con propósito.</h2>
          </div>

          <div className={styles.principlesGrid}>
            <article className={styles.principleCard}>
              <span className={styles.cardNumber}>01</span>
              <h3>Enfoque estratégico</h3>
              <p>
                Diseñamos eventos que comunican, posicionan y generan
                resultados para las marcas. Cada proyecto se construye
                con visión estratégica y una estética cuidada.
              </p>
            </article>

            <article className={styles.principleCard}>
              <span className={styles.cardNumber}>02</span>
              <h3>Creatividad y diseño</h3>
              <p>
                Transformamos ideas en propuestas de experiencia,
                integrando creatividad, gastronomía y producción
                para responder a las necesidades de cada proyecto.
              </p>
            </article>

            <article className={styles.principleCard}>
              <span className={styles.cardNumber}>03</span>
              <h3>Producción integral</h3>
              <p>
                Combinamos planeación y ejecución operativa para
                desarrollar eventos empresariales, activaciones
                de marca y celebraciones corporativas.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className={styles.objective}>
        <div className={styles.objectiveContent}>
          <span className={styles.eyebrow}>NUESTRO OBJETIVO</span>
          <h2>
            Convertir cada evento en una oportunidad para conectar,
            comunicar y dejar huella.
          </h2>
          <p>
            Creamos experiencias que impactan audiencias, refuerzan
            reputaciones y generan recordación para nuestros clientes.
          </p>
        </div>
      </section>

      <section className={styles.services}>
        <div className={styles.container}>
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>LO QUE HACEMOS</span>
            <h2>Diseñamos diferentes formas de vivir una experiencia.</h2>
          </div>

          <div className={styles.servicesGrid}>
            <Link href="/eventos-corporativos" className={styles.serviceLink}>
              <span>01</span>
              <h3>Eventos corporativos</h3>
              <span className={styles.arrow}>↗</span>
            </Link>

            <Link
              href="/experiencias-gastronomicas"
              className={styles.serviceLink}
            >
              <span>02</span>
              <h3>Experiencias gastronómicas</h3>
              <span className={styles.arrow}>↗</span>
            </Link>

            <Link
              href="/experiencias-de-cafe"
              className={styles.serviceLink}
            >
              <span>03</span>
              <h3>Experiencias de café</h3>
              <span className={styles.arrow}>↗</span>
            </Link>

            <Link href="/event-wedding" className={styles.serviceLink}>
              <span>04</span>
              <h3>Event Wedding</h3>
              <span className={styles.arrow}>↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section className={styles.cta}>
        <div className={styles.ctaContent}>
          <span className={styles.eyebrow}>HAGAMOS ALGO EXTRAORDINARIO</span>
          <h2>Tu próxima experiencia comienza con una idea.</h2>
          <p>
            Cuéntanos qué tienes en mente y exploremos juntos
            las posibilidades de tu próximo evento.
          </p>
          <Link href="/cotizar-evento" className={styles.primaryButton}>
            Cotizar un evento <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
