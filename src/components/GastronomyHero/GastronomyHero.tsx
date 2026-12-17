
import Image from "next/image";
import Link from "next/link";
import styles from "./GastronomyHero.module.css";

export default function GastronomyHero() {
  return (
    <section className={styles.hero}>
      <Image
        src="/gastronomy/gallery/gastronomy-hero.webp"
        alt="Experiencia gastronómica y catering de Event Design"
        fill
        priority
        sizes="100vw"
        className={styles.background}
      />

      <div className={styles.overlay} />

      <div className={styles.content}>
        <span className={styles.eyebrow}>
          EXPERIENCIAS GASTRONÓMICAS
        </span>

        <h1>
          El arte de compartir
          <span> experiencias extraordinarias.</span>
        </h1>

        <p>
          Diseñamos experiencias gastronómicas que despiertan los sentidos,
          conectan personas y convierten cada encuentro en un momento
          memorable.
        </p>

        <div className={styles.actions}>
          <Link href="#experiencias" className={styles.primaryButton}>
            Descubre nuestras experiencias
            <span>↓</span>
          </Link>

          <Link href="/cotizar-evento" className={styles.secondaryButton}>
            Solicitar cotización
          </Link>
        </div>
      </div>

      <div className={styles.bottom}>
        <span>DISEÑO</span>
        <span>GASTRONOMÍA</span>
        <span>EXPERIENCIAS</span>
      </div>
    </section>
  );
}
