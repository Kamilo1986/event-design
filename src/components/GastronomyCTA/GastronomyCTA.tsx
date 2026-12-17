
import Link from "next/link";
import styles from "./GastronomyCTA.module.css";

const whatsappMessage = encodeURIComponent(
  "Hola, estoy interesado en conocer más sobre las experiencias gastronómicas de Event Design y quisiera recibir información."
);

export default function GastronomyCTA() {
  return (
    <section className={styles.cta}>
      <div className={styles.container}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>HAGAMOS ALGO EXTRAORDINARIO</span>

          <h2>
            Tu próximo evento
            <span>merece una experiencia diferente.</span>
          </h2>

          <p>
            Creamos propuestas gastronómicas a la medida de tu celebración,
            integrando sabores, creatividad y momentos inolvidables.
          </p>

          <div className={styles.actions}>
            <Link href="/cotizar-evento" className={styles.primaryButton}>
              Cotizar mi evento
              <span>↗</span>
            </Link>

            <a
              href={`https://wa.me/573151138422?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.secondaryButton}
            >
              Hablar por WhatsApp
            </a>
          </div>
        </div>

        <div className={styles.decoration} aria-hidden="true">
          <span>EVENT-DESIGN</span>
          
        </div>
      </div>
    </section>
  );
}
