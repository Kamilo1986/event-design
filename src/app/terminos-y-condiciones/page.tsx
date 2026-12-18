import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";

const BASE_URL = "https://eventdesign.com.co";

export const metadata: Metadata = {
  title: "Términos y condiciones | Event Design",
  description:
    "Consulta las condiciones generales de uso del sitio web de Event Design y la información relacionada con sus servicios y solicitudes de cotización.",
  alternates: {
    canonical: `${BASE_URL}/terminos-y-condiciones`,
  },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: `${BASE_URL}/terminos-y-condiciones`,
    siteName: "Event Design",
    title: "Términos y condiciones | Event Design",
    description:
      "Información sobre las condiciones de uso del sitio web de Event Design.",
    images: [
      {
        url: "/images/og-event-design.jpg",
        width: 1200,
        height: 630,
        alt: "Event Design",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function TermsPage() {
  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>INFORMACIÓN LEGAL</span>
          <h1>Términos y condiciones</h1>
          <p>
            Información general sobre el acceso, la navegación y el uso
            del sitio web de Event Design.
          </p>
        </div>
      </header>

      <section className={styles.document}>
        <div className={styles.documentContainer}>
          <aside className={styles.notice}>
            <strong>Documento informativo</strong>
            <p>
              Este contenido es un borrador de condiciones generales
              de uso. Debe ser revisado y aprobado por Event Design
              antes de considerarse su documento legal definitivo.
            </p>
          </aside>

          <p className={styles.introduction}>
            Bienvenido al sitio web de <strong>Event Design</strong>.
            Al acceder y navegar por este sitio, el visitante puede
            consultar información sobre la empresa, sus servicios
            y sus canales de contacto. Las siguientes condiciones
            describen criterios generales para el uso de este sitio.
          </p>

          <article className={styles.article}>
            <h2>1. Identificación del sitio web</h2>
            <p>
              Este sitio web corresponde a Event Design, nombre comercial de
              Corporación Oro Negro S.A.S., sociedad que opera el sitio
              y desarrolla actividades relacionadas con la organización
              y producción de eventos y experiencias gastronómicas.
            </p>
            <p>
              El sitio está disponible en:
              <a href={BASE_URL}>{BASE_URL}</a>.
            </p>
          </article>

          <article className={styles.article}>
            <h2>2. Aceptación de las condiciones</h2>
            <p>
              La navegación por el sitio implica el conocimiento de
              estas condiciones generales. Si el visitante no está
              de acuerdo con ellas, puede abstenerse de utilizar
              el sitio web.
            </p>
          </article>

          <article className={styles.article}>
            <h2>3. Uso del sitio web</h2>
            <p>
              El visitante se compromete a utilizar el sitio de manera
              lícita y responsable, sin realizar actividades que puedan
              afectar su funcionamiento, seguridad, disponibilidad
              o los derechos de terceros.
            </p>
            <p>
              No está permitido utilizar los formularios o canales
              de contacto para enviar información falsa, contenido
              malicioso o comunicaciones que no correspondan
              a su finalidad.
            </p>
          </article>

          <article className={styles.article}>
            <h2>4. Información sobre los servicios</h2>
            <p>
              El sitio presenta información general sobre los servicios
              de Event Design. Los contenidos, descripciones, imágenes
              y referencias tienen una finalidad informativa.
            </p>
            <p>
              La disponibilidad, alcance, características, condiciones
              y valores de cada servicio deberán confirmarse mediante
              una propuesta o cotización específica.
            </p>
            <p>
              El envío de un formulario de cotización no constituye
              por sí mismo la aceptación de un contrato ni garantiza
              la reserva de una fecha o la prestación de un servicio.
            </p>
          </article>

          <article className={styles.article}>
            <h2>5. Solicitudes de cotización y contacto</h2>
            <p>
              Los visitantes pueden enviar solicitudes mediante los
              formularios y canales de contacto habilitados en el sitio.
              La información suministrada debe ser veraz, completa
              y corresponder a la persona que realiza la solicitud.
            </p>
            <p>
              Las solicitudes serán recibidas para su revisión y
              atención por parte del equipo de Event Design, de acuerdo
              con la información proporcionada y la disponibilidad
              de los canales de comunicación.
            </p>
            <p>
              Para iniciar una solicitud, visita nuestra página de
              <Link href="/cotizar-evento">cotización de eventos</Link>.
            </p>
          </article>

          <article className={styles.article}>
            <h2>6. Propiedad intelectual</h2>
            <p>
              Los elementos propios del sitio, incluyendo textos,
              diseños, imágenes, logotipos, elementos gráficos y
              contenidos, pueden estar protegidos por las normas
              aplicables de propiedad intelectual.
            </p>
            <p>
              No se autoriza su reproducción, distribución,
              transformación o utilización comercial sin la
              autorización correspondiente, salvo los usos
              permitidos por la legislación aplicable.
            </p>
          </article>

          <article className={styles.article}>
            <h2>7. Enlaces a sitios de terceros</h2>
            <p>
              Este sitio puede incluir enlaces a plataformas o sitios
              externos, como redes sociales y servicios de mensajería.
              Estos recursos se ofrecen para facilitar la comunicación
              y consulta de información.
            </p>
            <p>
              Event Design no controla necesariamente los contenidos,
              políticas o condiciones de los sitios externos. El uso
              de dichos servicios está sujeto a sus propias condiciones.
            </p>
          </article>

          <article className={styles.article}>
            <h2>8. Protección de datos personales</h2>
            <p>
              Los datos personales que los visitantes suministren
              mediante los formularios y canales de contacto serán
              tratados de acuerdo con la finalidad informada y con
              la normativa colombiana aplicable en materia de
              protección de datos personales.
            </p>
            <p>
              Para conocer las condiciones aplicables al tratamiento de datos
              personales y los mecanismos para ejercer los derechos de los
              titulares, consulta nuestra{" "}
              <Link href="/politica-de-tratamiento-de-datos">
                Política de tratamiento de datos personales
              </Link>.
            </p>
          </article>

          <article className={styles.article}>
            <h2>9. Disponibilidad y funcionamiento</h2>
            <p>
              Event Design procura mantener disponible y actualizado
              su sitio web. Sin embargo, pueden presentarse
              interrupciones, mantenimientos, fallas técnicas
              o situaciones ajenas a su control.
            </p>
          </article>

          <article className={styles.article}>
            <h2>10. Modificaciones</h2>
            <p>
              El contenido del sitio y estas condiciones generales
              podrán ser revisados y actualizados cuando resulte
              necesario. Las modificaciones deberán publicarse
              en esta misma página indicando la fecha de actualización.
            </p>
          </article>

          <article className={styles.article}>
            <h2>11. Contacto</h2>
            <p>
              Para consultas relacionadas con el sitio web o sus
              condiciones de uso, puedes comunicarte con Event Design:
            </p>
            <ul>
              <li>
                Correo:{" "}
                <a href="mailto:contacto@eventdesign.com.co">
                  contacto@eventdesign.com.co
                </a>
              </li>
              <li>
                Teléfono:{" "}
                <a href="tel:+573151138422">+57 315 113 8422</a>
              </li>
              <li>
                Ubicación: Carrera 38A #25-81, Bogotá, Colombia.
              </li>
            </ul>
            <p>
              También puedes visitar nuestra página de
              <Link href="/contacto">contacto</Link>.
            </p>
          </article>

          <div className={styles.documentFooter}>
            <p>
              Sitio web oficial de Event Design:
              {" "}
              <a href={BASE_URL}>{BASE_URL}</a>
            </p>
            <Link href="/" className={styles.backLink}>
              ← Volver al inicio
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

