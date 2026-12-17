
import Image from "next/image";
import Link from "next/link";
import styles from "./WeddingHero.module.css";

export default function WeddingHero() {
  return (
    <section className={styles.hero}>
      <Image
        src="/wedding/wedding-hero3.webp"
        alt="Decoración elegante de una boda diseñada por Event Design"
        fill
        priority
        sizes="100vw"
        className={styles.background}
      />

      <div className={styles.overlay} />

      <div className={styles.container}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>
          WEDDING DESIGN · EVENT DESIGN
          </span>

          <h1>
            El comienzo de una historia
            <span>merece ser extraordinario.</span>
          </h1>

          <p>
            Diseñamos bodas que reflejan su esencia. Creamos ambientes,
            experiencias y momentos inolvidables para celebrar el amor con
            personalidad y elegancia.
          </p>

          <div className={styles.actions}>
            <Link href="#experiencias" className={styles.primaryButton}>
              Descubrir nuestras bodas
              <span>↓</span>
            </Link>

            <a
              href="https://wa.me/573151138422?text=Hola%20Event%20Design%2C%20estoy%20interesado%2Fa%20en%20dise%C3%B1ar%20mi%20boda%20con%20ustedes.%20Me%20gustar%C3%ADa%20recibir%20informaci%C3%B3n."
              target="_blank"
              rel="noopener noreferrer"
              className={styles.secondaryButton}
            >
              Diseñar nuestra boda
            </a>
          </div>
        </div>

        <div className={styles.signature}>
          <span>Every love story</span>
          <span>deserves a beautiful beginning.</span>
        </div>
      </div>
    </section>
  );
}
