
import Image from "next/image";
import styles from "./CoffeeExperiences.module.css";

const experiences = [
  {
    image: "/coffee/experiences/coffee-station.webp",
    alt: "Estación especializada de café para eventos",
    number: "01",
    title: "Estaciones de café",
    description:
      "Espacios diseñados para ofrecer café y crear un punto de encuentro especial durante tu evento.",
  },
  {
    image: "/coffee/experiences/barista.webp",
    alt: "Barista preparando café durante un evento",
    number: "02",
    title: "Barismo en vivo",
    description:
      "Una experiencia donde la preparación del café se convierte en parte del espectáculo, con técnica y dedicación.",
  },
  {
    image: "/coffee/experiences/coffee-moments.webp",
    alt: "Servicio de café para compartir durante un evento",
    number: "03",
    title: "Momentos de café",
    description:
      "Propuestas de café pensadas para acompañar encuentros, celebraciones y jornadas corporativas.",
  },
];

export default function CoffeeExperiences() {
  return (
    <section className={styles.experiences} id="experiencias">
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>NUESTRAS EXPERIENCIAS</span>

          <h2>
            Mucho más que café.
            <span>Una experiencia para recordar.</span>
          </h2>

          <p>
            Diseñamos espacios y momentos alrededor del café para conectar
            personas y hacer de cada encuentro algo especial.
          </p>
        </div>

        <div className={styles.grid}>
          {experiences.map((experience) => (
            <article className={styles.card} key={experience.number}>
              <div className={styles.imageContainer}>
                <Image
                  src={experience.image}
                  alt={experience.alt}
                  fill
                  sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw"
                />
                <span className={styles.number}>
                  {experience.number}
                </span>
              </div>

              <div className={styles.cardContent}>
                <h3>{experience.title}</h3>
                <p>{experience.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
