
import Link from "next/link";
import styles from "./CorporateCTA.module.css";

export default function CorporateCTA() {
  return (
    <section className={styles.cta}>
      <div className={styles.container}>
        <span className={styles.eyebrow}>HAGAMOS ALGO EXTRAORDINARIO</span>

        <h2>
          Tu próximo evento
          <span> comienza con una idea.</span>
        </h2>

        <p>
          Cuéntanos qué tienes en mente. Nuestro equipo está listo para
          diseñar, planear y producir una experiencia empresarial a la
          altura de tu marca.
        </p>

        <div className={styles.actions}>
          <Link href="/cotizar-evento" className={styles.primaryButton}>
            Cotiza tu evento <span>↗</span>
          </Link>

          <a
            href="https://wa.me/573151138422?text=Hola%2C%20quiero%20informaci%C3%B3n%20sobre%20eventos%20corporativos."
            target="_blank"
            rel="noopener noreferrer"
            className={styles.secondaryButton}
          >
            Hablemos por WhatsApp
          </a>
        </div>

        <div className={styles.bottomText}>
          EVENT DESIGN <span>·</span> DISEÑO · PRODUCCIÓN · EXPERIENCIAS
        </div>
      </div>
    </section>
  );
}
