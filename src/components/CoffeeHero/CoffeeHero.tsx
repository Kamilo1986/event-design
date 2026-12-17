
import Image from "next/image";
import Link from "next/link";
import styles from "./CoffeeHero.module.css";

export default function CoffeeHero() {
  return (
    <section className={styles.hero}>
      <Image
        src="/coffee/coffee-hero.webp"
        alt="Estación de café especializada para eventos"
        fill
        priority
        sizes="100vw"
        className={styles.background}
      />

      <div className={styles.overlay} />

      <div className={styles.container}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>
            COFFEE EXPERIENCES · EVENT DESIGN
          </span>

          <h1>
            El café se convierte
            <span>en una experiencia.</span>
          </h1>

          <p>
            Creamos espacios donde el aroma, los sabores y el arte de preparar
            café se convierten en protagonistas de momentos especiales.
          </p>

          <div className={styles.actions}>
            <Link href="#experiencias" className={styles.primaryButton}>
              Descubrir experiencias
              <span>↓</span>
            </Link>

            <Link href="/cotizar-evento" className={styles.secondaryButton}>
              Cotizar experiencia
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
