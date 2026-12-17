
import Image from "next/image";
import styles from "./WeddingExperiences.module.css";

const services = [
  {
    image: "/wedding/experiences/planning.webp",
    alt: "Planeación y organización de una boda",
    number: "01",
    title: "Planeación integral",
    description:
      "Organizamos cada detalle para que todo fluya con armonía y puedas disfrutar cada instante de tu celebración.",
  },
  {
    image: "/wedding/experiences/decoration.webp",
    alt: "Decoración floral y ambientación elegante de boda",
    number: "02",
    title: "Diseño y decoración",
    description:
      "Creamos ambientes que reflejan su personalidad, con composiciones, flores y detalles llenos de elegancia.",
  },
  {
    image: "/wedding/experiences/gastronomy.webp",
    alt: "Montaje gastronómico para recepción de boda",
    number: "03",
    title: "Experiencias gastronómicas",
    description:
      "Propuestas gastronómicas y momentos alrededor de la mesa que complementan la celebración.",
  },
  {
    image: "/wedding/experiences/production.webp",
    alt: "Producción y montaje de una celebración de boda",
    number: "04",
    title: "Producción y montaje",
    description:
      "Coordinamos los espacios, el mobiliario, el montaje y los elementos necesarios para hacer realidad cada idea.",
  },
];

export default function WeddingExperiences() {
  return (
    <section className={styles.section} id="experiencias">
      <div className={styles.container}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>NUESTRO UNIVERSO WEDDING</span>

          <h2>
            Cada detalle cuenta.
            <span>Cada momento tiene su magia.</span>
          </h2>

          <p>
            Diseñamos celebraciones con identidad propia, cuidando cada
            elemento para crear una experiencia que permanezca en la memoria.
          </p>
        </header>

        <div className={styles.grid}>
          {services.map((service) => (
            <article className={styles.card} key={service.number}>
              <div className={styles.imageContainer}>
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 25vw"
                />
                <span className={styles.number}>{service.number}</span>
              </div>

              <div className={styles.cardContent}>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
