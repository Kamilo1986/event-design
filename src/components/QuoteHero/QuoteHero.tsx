
import Link from "next/link";
import styles from "./QuoteHero.module.css";

export default function QuoteHero() {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>
            EVENT DESIGN · HAGAMOS EQUIPO
          </span>

          <h1>
            Tu próximo evento
            <span>comienza con una gran idea.</span>
          </h1>

          <p>
            Cuéntanos qué tienes en mente. Nuestro equipo te acompañará
            para transformar tu idea en una experiencia diseñada
            especialmente para ti.
          </p>

          <div className={styles.actions}>
            <Link href="#solicitud" className={styles.primaryButton}>
              Solicitar cotización
              <span>↓</span>
            </Link>

            <a
              href="https://wa.me/573151138422"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.secondaryButton}
            >
              Hablar por WhatsApp
            </a>
          </div>
        </div>

        <div className={styles.visual} aria-hidden="true">
          <span className={styles.visualLabel}>YOUR IDEA</span>
          <span className={styles.visualTitle}>OUR</span>
          <span className={styles.visualTitleAccent}>CREATION</span>
          <div className={styles.visualLine} />
          <span className={styles.visualFooter}>
            EXPERIENCES THAT CONNECT
          </span>
        </div>
      </div>
    </section>
  );
}