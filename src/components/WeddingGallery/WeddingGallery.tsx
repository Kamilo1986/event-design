
import Image from "next/image";
import styles from "./WeddingGallery.module.css";

const photos = [
  {
    src: "/wedding/gallery/photo-1.webp",
    alt: "Ceremonia de boda con decoración floral",
    title: "Ceremonias",
    className: "large",
  },
  {
    src: "/wedding/gallery/photo-2.webp",
    alt: "Mesa elegante para recepción de boda",
    title: "Recepciones",
    className: "",
  },
  {
    src: "/wedding/gallery/photo-3.webp",
    alt: "Diseño floral para celebración de boda",
    title: "Diseño floral",
    className: "",
  },
  {
    src: "/wedding/gallery/photo-4.webp",
    alt: "Propuesta gastronómica para boda",
    title: "Gastronomía",
    className: "",
  },
  {
    src: "/wedding/gallery/photo-5.webp",
    alt: "Ambientación romántica de una boda",
    title: "Ambientación",
    className: "",
  },
  {
    src: "/wedding/gallery/photo-6.webp",
    alt: "Producción integral de una recepción de boda",
    title: "Producción integral",
    className: "wide",
  },
];

export default function WeddingGallery() {
  return (
    <section className={styles.gallery}>
      <div className={styles.container}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>INSPIRACIÓN WEDDING</span>

          <h2>
            Momentos únicos.
            <span>Detalles que permanecen.</span>
          </h2>

          <p>
            Cada celebración tiene una historia. Nosotros nos encargamos de
            convertirla en una experiencia visual y emocional inolvidable.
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
