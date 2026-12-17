
import Image from "next/image";
import Link from "next/link";
import styles from "./CorporateGallery.module.css";

const galleryImages = [
  {
    src: "/corporate-gallery/gallery-1.webp",
    alt: "Montaje y producción de evento corporativo",
    title: "Experiencias que conectan",
    category: "Eventos corporativos",
    className: "large",
  },
  {
    src: "/corporate-gallery/gallery-2.webp",
    alt: "Producción de convención empresarial",
    title: "Encuentros empresariales",
    category: "Convenciones",
    className: "small",
  },
  {
    src: "/corporate-gallery/gallery-3.webp",
    alt: "Experiencia gastronómica para empresas",
    title: "Gastronomía y experiencias",
    category: "Experiencias gastronómicas",
    className: "small",
  },
  {
    src: "/corporate-gallery/gallery-4.webp",
    alt: "Montaje para lanzamiento de marca",
    title: "Marcas que dejan huella",
    category: "Lanzamientos",
    className: "small",
  },
  {
    src: "/corporate-gallery/gallery-5.webp",
    alt: "Espacio de networking empresarial",
    title: "Espacios para conectar",
    category: "Networking",
    className: "large",
  },
  {
    src: "/corporate-gallery/gallery-6.webp",
    alt: "Celebración y evento empresarial",
    title: "Momentos extraordinarios",
    category: "Celebraciones",
    className: "full",
  },
];

export default function CorporateGallery() {
  return (
    <section className={styles.gallery} id="galeria-corporativa">
      <div className={styles.container}>
        <header className={styles.header}>
          <div>
            <span className={styles.eyebrow}>NUESTRO PORTAFOLIO</span>

            <h2>
              Experiencias que
              <span> hablan por sí solas.</span>
            </h2>
          </div>

          <p>
            Cada encuentro es una oportunidad para crear conexiones,
            transmitir ideas y construir recuerdos. Descubre algunas de
            las experiencias que hemos hecho realidad.
          </p>
        </header>

        <div className={styles.grid}>
          {galleryImages.map((item, index) => (
            <article
              className={`${styles.imageCard} ${styles[item.className]}`}
              key={item.src}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 60vw"
                priority={index === 0}
                className={styles.image}
              />

              <div className={styles.overlay}>
                <span className={styles.category}>{item.category}</span>
                <h3>{item.title}</h3>
                <span className={styles.arrow}>↗</span>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.footer}>
          <p>
            ¿Tienes una idea? Hagamos que se convierta en una experiencia.
          </p>

          <Link href="/cotizar-evento" className={styles.cta}>
            Diseñemos tu evento <span>↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
