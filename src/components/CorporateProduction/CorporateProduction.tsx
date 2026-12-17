
import styles from "./CorporateProduction.module.css";

const productionAreas = [
  {
    number: "01",
    title: "Conceptualización y diseño",
    description:
      "Transformamos las ideas de cada marca en conceptos creativos que conectan con sus objetivos y transmiten su identidad.",
    items: ["Concepto creativo", "Diseño de experiencias", "Ambientación y decoración"],
  },
  {
    number: "02",
    title: "Planeación y logística",
    description:
      "Organizamos cada detalle para garantizar una experiencia coordinada, eficiente y alineada con las necesidades del evento.",
    items: ["Planeación estratégica", "Coordinación de proveedores", "Gestión logística"],
  },
  {
    number: "03",
    title: "Producción y montaje",
    description:
      "Hacemos realidad cada propuesta mediante la integración de recursos técnicos, mobiliario, escenografía y gastronomía.",
    items: ["Montaje de espacios", "Producción técnica", "Mobiliario y elementos"],
  },
  {
    number: "04",
    title: "Ejecución y acompañamiento",
    description:
      "Acompañamos cada momento del evento con un equipo preparado para cuidar los detalles y garantizar una ejecución impecable.",
    items: ["Coordinación en sitio", "Atención durante el evento", "Supervisión integral"],
  },
];

export default function CorporateProduction() {
  return (
    <section className={styles.production} id="produccion-integral">
      <div className={styles.container}>
        <div className={styles.heading}>
          <span className={styles.eyebrow}>NUESTRO PROCESO</span>

          <h2>
            Cada detalle cuenta.
            <span> Nosotros lo hacemos posible.</span>
          </h2>

          <p>
            Integramos creatividad, estrategia y capacidad operativa para
            desarrollar eventos corporativos de principio a fin. Nos
            encargamos de cada etapa para que las marcas puedan concentrarse
            en lo verdaderamente importante: vivir la experiencia.
          </p>
        </div>

        <div className={styles.areas}>
          {productionAreas.map((area) => (
            <article className={styles.area} key={area.number}>
              <div className={styles.areaTop}>
                <span className={styles.number}>{area.number}</span>
                <span className={styles.line} />
              </div>

              <h3>{area.title}</h3>

              <p>{area.description}</p>

              <ul>
                {area.items.map((item) => (
                  <li key={item}>
                    <span className={styles.check}>✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className={styles.bottom}>
          <div>
            <span className={styles.bottomLabel}>EVENT DESIGN</span>
            <h3>Una sola visión. Una producción integral.</h3>
          </div>

          <a href="/cotizar-evento" className={styles.cta}>
            Hablemos de tu evento <span>↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
