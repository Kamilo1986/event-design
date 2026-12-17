
import Image from "next/image";
import styles from "./CoffeeQRExperience.module.css";

const COFFEE_EXPERIENCE_URL = "https://tinyurl.com/2hdajzj6";

export default function CoffeeQRExperience() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>
            COFFEE EXPERIENCE · EVENT DESIGN
          </span>

          <h2>
            No solo servimos café.
            <span>Compartimos su cultura, su historia y su esencia.</span>
          </h2>

          <p className={styles.description}>
            Transformamos el café en una experiencia que despierta los sentidos,
            conecta personas y transmite conocimiento. Contamos con propuestas
            especializadas para quienes quieren descubrir, aprender y disfrutar
            el fascinante mundo del café.
          </p>

          <div className={styles.services}>
            <article>
              <span>01</span>
              <div>
                <h3>Experiencias de café</h3>
                <p>
                  Actividades sensoriales y experiencias diseñadas para
                  sorprender y conectar.
                </p>
              </div>
            </article>

            <article>
              <span>02</span>
              <div>
                <h3>Catas especializadas</h3>
                <p>
                  Un recorrido por aromas, sabores, perfiles y características
                  que hacen único cada café.
                </p>
              </div>
            </article>

            <article>
              <span>03</span>
              <div>
                <h3>Conferencias sobre café</h3>
                <p>
                  Espacios de conocimiento para descubrir el origen, la cultura
                  y el universo que hay detrás de cada taza.
                </p>
              </div>
            </article>
          </div>
        </div>

        <div className={styles.qrSide}>
          <a
            href={COFFEE_EXPERIENCE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.qrCard}
            aria-label="Abrir la experiencia Coffee Experience de Event Design"
          >
            <span className={styles.qrLabel}>
              DESCUBRE COFFEE EXPERIENCE
            </span>

            <div className={styles.qrContainer}>
              <Image
                src="/qrs/qr12.webp"
                alt="Código QR de Coffee Experience de Event Design"
                fill
                sizes="(max-width: 700px) 75vw, 320px"
                className={styles.qr}
              />
            </div>

            <h3>Escanea y vive la experiencia</h3>

            <p>
              Explora nuestra propuesta y descubre todo lo que el café puede
              despertar.
            </p>

            <span className={styles.brand}>EVENT DESIGN</span>

            <span className={styles.qrAction}>
              Explorar experiencia →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
