
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./ContactForm.module.css";

const eventImages = [
  "/events/hero-11.jpeg",
  "/events/hero-12.jpeg",
  "/events/hero-13.jpeg",
];

export default function ContactForm() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Carrusel automático de imágenes
  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrentSlide((previous) =>
        previous === eventImages.length - 1 ? 0 : previous + 1
      );
    }, 4000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section
      id="contact"
      className={styles.contactSection}
      aria-labelledby="contact-title"
    >
      <div className={styles.contactContainer}>
        <div className={styles.contactGrid}>
          {/* CONTENIDO CTA */}
          <div className={styles.contentColumn}>
            <span className={styles.eyebrow}>
              HAGAMOS ALGO EXTRAORDINARIO
            </span>

            <h2
              id="contact-title"
              className={styles.contactTitle}
            >
              Tu próximo evento merece una experiencia extraordinaria.
            </h2>

            <p className={styles.contactDescription}>
              Cuéntanos tu idea y diseñemos juntos un evento que conecte
              personas, transmita emociones y permanezca en la memoria.
            </p>

            <div className={styles.benefits}>
              <span>✓ Propuestas personalizadas</span>
              <span>✓ Acompañamiento profesional</span>
              <span>✓ Experiencias diseñadas a tu medida</span>
            </div>

            <Link
              href="/cotizar-evento"
              className={styles.oliveButton}
              onClick={() => {
                window.dataLayer = window.dataLayer || [];
                window.dataLayer.push({
                  event: "click_cotizar_evento",
                  origen: "landing_principal",
                });
              }}
            >
              Solicitar cotización
              <span aria-hidden="true">→</span>
            </Link>

            <p className={styles.formNote}>
              Cuéntanos qué tienes en mente. Nosotros hacemos que suceda.
            </p>
          </div>

          {/* CARRUSEL DE IMÁGENES */}
          <div className={styles.imageColumn}>
            <div className={styles.imageCarousel}>
              <Image
                key={eventImages[currentSlide]}
                src={eventImages[currentSlide]}
                alt="Experiencias y producción de eventos de Event Design"
                fill
                sizes="(max-width: 768px) 100vw, 550px"
                className={styles.eventImage}
                priority={false}
              />

              <div className={styles.imageOverlay}>
                <span>EVENT DESIGN</span>
                <p>Experiencias que conectan.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
