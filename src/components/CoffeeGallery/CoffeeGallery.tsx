
import Image from "next/image";
import styles from "./CoffeeGallery.module.css";

const photos = [
  {
    src: "/coffee/gallery/photo-1.webp",
    alt: "Experiencia de cata especializada de café",
    title: "Catas de café",
    className: "large",
  },
  {
    src: "/coffee/gallery/photo-2.webp",
    alt: "Barista preparando café artesanal",
    title: "Arte del barismo",
    className: "",
  },
  {
    src: "/coffee/gallery/photo-3.webp",
    alt: "Conferencia y formación sobre cultura cafetera",
    title: "Conocimiento cafetero",
    className: "",
  },
  {
    src: "/coffee/gallery/photo-4.webp",
    alt: "Preparación de café mediante métodos especiales",
    title: "Métodos de preparación",
    className: "",
  },
  {
    src: "/coffee/gallery/photo-5.webp",
    alt: "Granos de café y experiencia sensorial",
    title: "Aromas y sabores",
    className: "",
  },
  {
    src: "/coffee/gallery/photo-16.webp",
    alt: "Estación de café para eventos",
    title: "Estaciones de café",
    className: "wide",
  },
];

export default function CoffeeGallery() {
  return (
    <section className={styles.gallery}>
      <div className={styles.container}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>EL UNIVERSO DEL CAFÉ</span>

          <h2>
            Una experiencia que
            <span>se descubre en cada detalle.</span>
          </h2>

          <p>
            Del origen a la taza: conocimiento, preparación y sensaciones que
            convierten cada encuentro en una experiencia memorable.
          </p>
        </header>

        <div className={styles.grid}>
          {photos.map((photo, index) => (
            <figure
              key={photo.src}
              className={`${styles.photo} ${
                photo.className === "large" ? styles.large : ""
              } ${photo.className === "wide" ? styles.wide : ""}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw"
                priority={index < 2}
              />

              <div className={styles.overlay}>
                <figcaption>{photo.title}</figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
