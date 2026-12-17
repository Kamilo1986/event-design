
import Image from "next/image";
import Link from "next/link";
import styles from "./CorporateEventTypes.module.css";

const eventTypes = [
  {
    number: "01",
    title: "Convenciones y congresos",
    description:
      "Encuentros empresariales, convenciones y congresos diseñados para compartir conocimiento, conectar personas y generar oportunidades.",
    image: "/corporate-events/conventions.webp",
    alt: "Convención corporativa con escenario y asistentes",
  },
  {
    number: "02",
    title: "Lanzamientos de marca",
    description:
      "Presentaciones de productos y experiencias de marca creadas para generar impacto y conectar con nuevos públicos.",
    image: "/corporate-events/launches.webp",
    alt: "Lanzamiento corporativo de marca y producto",
  },
  {
    number: "03",
    title: "Networking empresarial",
    description:
      "Espacios de encuentro que facilitan las relaciones comerciales, fortalecen alianzas y acercan a clientes y colaboradores.",
    image: "/corporate-events/networking.webp",
    alt: "Encuentro empresarial de networking",
  },
  {
    number: "04",
    title: "Celebraciones corporativas",
    description:
      "Aniversarios, reconocimientos y celebraciones empresariales que merecen experiencias especiales y memorables.",
    image: "/corporate-events/celebrations.webp",
    alt: "Celebración empresarial y cena corporativa",
  },
  {
    number: "05",
    title: "Ferias y activaciones de marca",
    description:
      "Experiencias presenciales que permiten presentar marcas, interactuar con públicos y crear conexiones significativas.",
    image: "/corporate-events/exhibitions.webp",
    alt: "Feria empresarial y activación de marca",
  },
  {
    number: "06",
    title: "Integraciones empresariales",
    description:
      "Actividades y experiencias diseñadas para fortalecer equipos, promover la colaboración y crear vínculos.",
    image: "/corporate-events/team-building.webp",
    alt: "Actividad de integración empresarial",
  },
];

export default function CorporateEventTypes() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* ENCABEZADO */}

        <div className={styles.sectionHeader}>
          <span className={styles.eyebrow}>
            NUESTROS EVENTOS
          </span>

          <h2 className={styles.title}>
            Creamos experiencias para{" "}
            <span>cada ocasión empresarial.</span>
          </h2>

          <p className={styles.subtitle}>
            Diseñamos propuestas a la medida de cada empresa,
            integrando creatividad, planeación y producción
            para transformar cada encuentro en una experiencia.
          </p>
        </div>

        {/* TARJETAS */}

        <div className={styles.grid}>
          {eventTypes.map((event) => (
            <article
              key={event.number}
              className={styles.card}
            >
              <div className={styles.imageWrapper}>
                <Image
                  src={event.image}
                  alt={event.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1100px) 50vw, 33vw"
                  className={styles.image}
                />

                <span className={styles.number}>
                  {event.number}
                </span>

                <div className={styles.imageOverlay} />
              </div>

              <div className={styles.cardContent}>
                <h3>{event.title}</h3>

                <p>{event.description}</p>

                <Link
                  href="/cotizar-evento"
                  className={styles.cardLink}
                  aria-label={`Cotizar evento: ${event.title}`}
                >
                  Cotizar experiencia
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* CIERRE */}

        <div className={styles.bottomCallout}>
          <p>
            ¿Tienes una idea diferente para tu empresa?
          </p>

          <Link
            href="/cotizar-evento"
            className={styles.bottomButton}
          >
            Diseñemos tu próximo evento
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
