
import Image from "next/image";
import styles from "./GastronomyExperiences.module.css";

const experiences = [
  {
    title: "Sabores del desierto",
    description:
      "Una travesía de sabores, aromas y sensaciones que transforma la gastronomía en una aventura para los sentidos.",
    image: "/qrs/qr1.webp",
    url: "https://tinyurl.com/m2wnkma6",
  },
  {
    title: "Arroces internacionales",
    description:
      "Un recorrido por diferentes culturas a través de sus sabores, donde cada preparación cuenta una historia.",
    image: "/qrs/qr2.webp",
    url: "https://tinyurl.com/Arroces-internacionales",
  },
  {
    title: "Asia",
    description:
      "Tradición, color y creatividad se encuentran en una experiencia que invita a descubrir nuevos sabores.",
    image: "/qrs/qr3.webp",
    url: "https://tinyurl.com/mu4xphaa",
  },
  {
    title: "Mediterránea",
    description:
      "La esencia del Mediterráneo llega a la mesa con ingredientes, aromas y momentos para compartir.",
    image: "/qrs/qr4.webp",
    url: "https://tinyurl.com/5385kbm6",
  },
  {
    title: "Brunch típico",
    description:
      "Mucho más que un desayuno: un encuentro lleno de tradición, cercanía y sabores que despiertan sonrisas.",
    image: "/qrs/qr5.webp",
    url: "https://tinyurl.com/brunchtipico",
  },
  {
    title: "México lindo y querido",
    description:
      "Una celebración de la cultura mexicana donde la gastronomía, la música y la alegría se convierten en protagonistas.",
    image: "/qrs/qr6.webp",
    url: "https://tinyurl.com/4kp2dcr7",
  },
  {
    title: "La Dolce Vita",
    description:
      "Un homenaje a la vida italiana: sabores memorables, buena compañía y el placer de disfrutar cada instante.",
    image: "/qrs/qr7.webp",
    url: "https://tinyurl.com/362nnrc7",
  },
  {
    title: "El arte a la parrilla",
    description:
      "El fuego se convierte en espectáculo y cada preparación en una invitación a disfrutar con todos los sentidos.",
    image: "/qrs/qr8.webp",
    url: "https://tinyurl.com/y9cctnwt",
  },
  {
    title: "Mixología",
    description:
      "Colores, aromas y combinaciones sorprendentes para convertir cada bebida en parte de la experiencia.",
    image: "/qrs/qr9.webp",
    url: "https://tinyurl.com/yxcanhcy",
  },
  {
    title: "Gastro-Drinks",
    description:
      "Una fusión creativa entre gastronomía y bebidas que sorprende, conecta y despierta nuevas sensaciones.",
    image: "/qrs/qr10.webp",
    url: "https://tinyurl.com/3yrs9wpw",
  },
];

export default function GastronomyExperiences() {
  return (
    <section className={styles.experiences} id="experiencias">
      <div className={styles.container}>
        <header className={styles.header}>
          <span className={styles.eyebrow}>
            DESCUBRE NUESTRAS EXPERIENCIAS
          </span>

          <h2>
            No se trata solo de servir un plato.
            <span> Se trata de crear momentos inolvidables.</span>
          </h2>

          <p>
            Diseñamos experiencias que despiertan los sentidos, involucran
            a cada invitado y transforman la gastronomía en una oportunidad
            para conectar, descubrir y compartir.
          </p>
        </header>

        <div className={styles.grid}>
          {experiences.map((experience) => (
            <article className={styles.card} key={experience.title}>
              <a
                href={experience.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.qrLink}
                aria-label={`Abrir experiencia ${experience.title}`}
              >
                <div className={styles.qrContainer}>
                  <Image
                    src={experience.image}
                    alt={`Código QR de ${experience.title}`}
                    fill
                    sizes="(max-width: 600px) 145px, (max-width: 1100px) 155px, 180px"
                    className={styles.qr}
                  />
                </div>
              </a>

              <h3>{experience.title}</h3>

              <p className={styles.description}>
                {experience.description}
              </p>

              <a
                href={experience.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                Descubrir experiencia <span>↗</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
