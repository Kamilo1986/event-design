
import Image from "next/image";
import styles from "./GastronomyGallery.module.css";

const photos = [
  {
    src: "/gastronomy/gallery/photo-1.webp",
    alt: "Montaje completo de una experiencia gastronómica",
    className: "large",
  },
  {
    src: "/gastronomy/gallery/photo-2.webp",
    alt: "Presentación de platos gastronómicos",
    className: "",
  },
  {
    src: "/gastronomy/gallery/photo-3.webp",
    alt: "Estaciones gastronómicas para eventos",
    className: "",
  },
  {
    src: "/gastronomy/gallery/photo-4.webp",
    alt: "Preparación gastronómica en vivo",
    className: "",
  },
  {
    src: "/gastronomy/gallery/photo-5.webp",
    alt: "Ambientación y decoración de experiencias",
    className: "",
  },
  {
    src: "/gastronomy/gallery/photo-8.webp",
    alt: "Invitados disfrutando de una experiencia gastronómica",
    className: "wide",
  },
];

export default function GastronomyGallery() {
  return (
    <section className={styles.gallery}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>NUESTRO TRABAJO</span>
          <h2>
            Experiencias que se viven
            <span>con todos los sentidos.</span>
          </h2>
          <p>
            Cada detalle, cada sabor y cada espacio hacen parte de una
            experiencia diseñada para compartir.
          </p>
        </div>

        <div className={styles.grid}>
          {photos.map((photo, index) => (
            <div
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
