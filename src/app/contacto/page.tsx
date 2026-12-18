import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";

const BASE_URL = "https://eventdesign.com.co";

export const metadata: Metadata = {
  title: "Contacto | Event Design Bogotá",
  description:
    "Contacta a Event Design en Bogotá. Escríbenos, llámanos o comunícate por WhatsApp para conocer nuestros servicios y proyectos.",
  alternates: {
    canonical: `${BASE_URL}/contacto`,
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: `${BASE_URL}/contacto`,
    siteName: "Event Design",
    title: "Contacto | Event Design",
    description:
      "Estamos disponibles para conversar sobre tu próximo evento y tus ideas.",
    images: [
      {
        url: "/images/og-event-design.jpg",
        width: 1200,
        height: 630,
        alt: "Contacto Event Design",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ContactPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>HABLEMOS</span>
          <h1>Estamos listos para escuchar tu próxima idea.</h1>
          <p>
            Cada gran experiencia comienza con una conversación.
            Cuéntanos qué tienes en mente y conozcamos las posibilidades
            de trabajar juntos.
          </p>
          <Link href="/cotizar-evento" className={styles.primaryButton}>
            Cuéntanos sobre tu evento <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className={styles.contactSection}>
        <div className={styles.container}>
          <div className={styles.heading}>
            <span className={styles.eyebrow}>INFORMACIÓN DE CONTACTO</span>
            <h2>Conectemos.</h2>
            <p>
              Puedes comunicarte con nuestro equipo a través de los
              siguientes canales.
            </p>
          </div>

          <div className={styles.contactGrid}>
            <article className={styles.contactCard}>
              <span className={styles.icon} aria-hidden="true">✉</span>
              <h3>Correo electrónico</h3>
              <p>Escríbenos para compartir tus preguntas o propuestas.</p>
              <a href="mailto:contacto@eventdesign.com.co">
                contacto@eventdesign.com.co
              </a>
            </article>

            <article className={styles.contactCard}>
              <span className={styles.icon} aria-hidden="true">☎</span>
              <h3>Teléfono</h3>
              <p>Comunícate directamente con nuestro equipo.</p>
              <a href="tel:+573151138422">+57 315 113 8422</a>
            </article>

            <article className={styles.contactCard}>
              <span className={styles.icon} aria-hidden="true">◉</span>
              <h3>WhatsApp</h3>
              <p>Conversemos sobre tu idea y los detalles de tu evento.</p>
              <a
                href="https://wa.me/573151138422"
                target="_blank"
                rel="noopener noreferrer"
              >
                Escribir por WhatsApp ↗
              </a>
            </article>

            <article className={styles.contactCard}>
              <span className={styles.icon} aria-hidden="true">⌖</span>
              <h3>Ubicación</h3>
              <p>Encuéntranos en Bogotá, Colombia.</p>
              <address>
                Carrera 38A #25-81
                <br />
                Bogotá, Colombia
              </address>
            </article>
          </div>
        </div>
      </section>

      <section className={styles.socialSection}>
        <div className={styles.socialContent}>
          <span className={styles.eyebrow}>SÍGUENOS</span>
          <h2>También estamos en redes sociales.</h2>
          <p>
            Conoce más sobre nuestro trabajo, proyectos y experiencias.
          </p>
          <div className={styles.socialLinks}>
            <a
              href="https://www.instagram.com/eventdesign.em"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram ↗
            </a>
            <a
              href="https://www.facebook.com/share/14UjDR6DVdp/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook ↗
            </a>
          </div>
        </div>
      </section>

      <section className={styles.cta}>
        <div className={styles.ctaContent}>
          <span className={styles.eyebrow}>TU IDEA PUEDE HACERSE REALIDAD</span>
          <h2>¿Tienes un evento en mente?</h2>
          <p>
            Comparte los detalles de tu proyecto a través de nuestro
            formulario de cotización.
          </p>
          <Link href="/cotizar-evento" className={styles.primaryButton}>
            Solicitar cotización <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
