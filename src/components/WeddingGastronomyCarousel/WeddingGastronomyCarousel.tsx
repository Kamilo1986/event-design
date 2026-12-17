
import Image from "next/image";
import styles from "./WeddingGastronomyCarousel.module.css";

const photos = Array.from({ length: 20 }, (_, index) => {
  const number = String(index + 1).padStart(2, "0");

  return {
    src: `/wedding/gastronomy/photo-${number}.webp`,
    alt: `Gastronomía para bodas de Event Design, fotografía ${index + 1}`,
  };
});

export default function WeddingGastronomyCarousel() {
  return (
    <section
      className={styles.section}
      aria-label="Galería de gastronomía para bodas"
    >
      <div className={styles.heading}>
        <span className={styles.eyebrow}>WEDDING GASTRONOMY</span>

        <h2>
          Una celebración también
          <span>se recuerda por sus sabores.</span>
        </h2>

        <p>
          Propuestas gastronómicas que acompañan cada momento
          y convierten la celebración en una experiencia especial.
        </p>
      </div>

      <div className={styles.carousel}>
        <div className={styles.track}>
          {[0, 1].map((group) => (
            <div
              className={styles.group}
              key={group}
              aria-hidden={group === 1}
            >
              {photos.map((photo, index) => (
                <div className={styles.photo} key={`${group}-${index}`}>
                  <Image
                    src={photo.src}
                    alt={group === 0 ? photo.alt : ""}
                    fill
                    sizes="(max-width: 600px) 75vw, (max-width: 900px) 45vw, 30vw"
                    className={styles.image}
                    priority={group === 0 && index < 3}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
