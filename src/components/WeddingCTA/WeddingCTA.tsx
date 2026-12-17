
import Link from "next/link";
import styles from "./WeddingCTA.module.css";

const whatsappMessage = encodeURIComponent(
  "Hola Event Design, estoy interesado/a en diseñar mi boda con ustedes. Me gustaría recibir información."
);

export default function WeddingCTA() {
  return (
    <section className={styles.cta}>
      <div className={styles.container}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>
            YOUR STORY · OUR CREATION
          </span>

          <h2>
            Una historia de amor.
            <span>Una celebración inolvidable.</span>
          </h2>

          <p>
            Nos encargamos de transformar sus ideas en una celebración llena
            de personalidad, belleza y momentos que permanecerán para siempre.
            Comencemos a diseñar el día de sus sueños.
          </p>

          <div className={styles.actions}>
            <Link href="/cotizar-evento" className={styles.primaryButton}>
              Diseñar nuestra boda
              <span>↗</span>
            </Link>

            <a
              href={`https://wa.me/573151138422?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.secondaryButton}
            >
              Hablar con un asesor
            </a>
          </div>
        </div>

        <div className={styles.decoration} aria-hidden="true">
          <span>LOVE</span>
          <span>STORIES</span>
        </div>
      </div>
    </section>
  );
}
