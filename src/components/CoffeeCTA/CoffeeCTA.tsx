
import Link from "next/link";
import styles from "./CoffeeCTA.module.css";

const whatsappMessage = encodeURIComponent(
  "Hola, estoy interesado en las experiencias de café de Event Design. Quisiera conocer sus opciones de catas, conferencias y experiencias de cafe."
);

export default function CoffeeCTA() {
  return (
    <section className={styles.cta}>
      <div className={styles.container}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>EL CAFÉ NOS CONECTA</span>

          <h2>
            Hagamos de tu próximo encuentro
            <span>una experiencia extraordinaria.</span>
          </h2>

          <p>
            Llevamos el conocimiento, los aromas y la cultura del café a tus
            eventos. Creamos experiencias para compartir, aprender y sorprender.
          </p>

          <div className={styles.actions}>
            <Link href="/cotizar-evento" className={styles.primaryButton}>
              Diseñar mi experiencia
              <span>↗</span>
            </Link>

            <a
              href={`https://wa.me/573151138422?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.secondaryButton}
            >
              Contactar por WhatsApp
            </a>
          </div>
        </div>

        <div className={styles.decoration} aria-hidden="true">
          <span>COFFEE</span>
          <span>EXPERIENCE</span>
        </div>
      </div>
    </section>
  );
}
