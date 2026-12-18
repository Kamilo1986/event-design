import type { Metadata } from "next";
import Link from "next/link";
import styles from "../terminos-y-condiciones/page.module.css";

export const metadata: Metadata = {
  title: "Política de tratamiento de datos personales | Event Design",
  description:
    "Conoce cómo Corporación Oro Negro S.A.S., bajo su nombre comercial Event Design, trata los datos personales.",
  alternates: {
    canonical: "/politica-de-tratamiento-de-datos",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function PoliticaTratamientoDatosPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>INFORMACIÓN LEGAL</span>
          <h1>Política de tratamiento de datos personales</h1>
          <p>
            Información sobre el tratamiento de datos personales relacionado
            con las solicitudes, consultas y servicios de Event Design.
          </p>
        </div>
      </section>

      <section className={styles.document}>
        <div className={styles.documentContainer}>
          <div className={styles.notice}>
            <strong>Documento sujeto a revisión y aprobación</strong>
            <p>
              Esta es una versión inicial de la política. Antes de su
              publicación definitiva, Corporación Oro Negro S.A.S. debe
              verificar que su contenido corresponda a sus procedimientos
              reales de tratamiento de datos y someterlo a revisión jurídica.
            </p>
          </div>

          <p className={styles.introduction}>
            La presente política describe los criterios generales aplicables
            al tratamiento de datos personales por parte de{" "}
            <strong>Corporación Oro Negro S.A.S.</strong>, sociedad que opera
            comercialmente bajo el nombre <strong>Event Design</strong> y
            desarrolla actividades relacionadas con la organización y
            producción de eventos y experiencias gastronómicas.
          </p>

          <article className={styles.article}>
            <h2>1. Responsable del tratamiento</h2>
            <p>
              <strong>Razón social:</strong> Corporación Oro Negro S.A.S.
            </p>
            <p>
              <strong>Nombre comercial:</strong> Event Design.
            </p>
            <p>
              <strong>Correo para asuntos de datos personales:</strong>{" "}
              <a href="mailto:contacto@eventdesign.com.co">
                contacto@eventdesign.com.co
              </a>
            </p>
            <p>
              <strong>Teléfono:</strong> +57 315 113 8422.
            </p>
            <p>
              <strong>Dirección de contacto:</strong> Carrera 38A #25-81,
              Bogotá, Colombia.
            </p>
          </article>

          <article className={styles.article}>
            <h2>2. Marco normativo</h2>
            <p>
              El tratamiento de datos personales se realizará conforme a la
              Ley 1581 de 2012, sus normas reglamentarias y las disposiciones
              que las modifiquen o complementen, así como las demás normas
              colombianas que resulten aplicables.
            </p>
          </article>

          <article className={styles.article}>
            <h2>3. Datos personales que pueden ser tratados</h2>
            <p>
              En el desarrollo de sus actividades, Event Design puede
              solicitar o recibir, según el servicio o solicitud:
            </p>
            <ul>
              <li>Nombres y apellidos.</li>
              <li>Correo electrónico.</li>
              <li>Número de teléfono o celular.</li>
              <li>Empresa u organización a la que pertenece el titular.</li>
              <li>Ciudad o lugar de realización del evento.</li>
              <li>Fecha, tipo y características del evento.</li>
              <li>Número estimado de asistentes.</li>
              <li>Información adicional que el titular incluya voluntariamente en su solicitud.</li>
            </ul>
          </article>

          <article className={styles.article}>
            <h2>4. Finalidades del tratamiento</h2>
            <p>Los datos personales podrán utilizarse para:</p>
            <ul>
              <li>Recibir, gestionar y responder solicitudes de cotización.</li>
              <li>Contactar al titular por los medios que haya suministrado.</li>
              <li>Conocer los requerimientos relacionados con un evento.</li>
              <li>Preparar propuestas comerciales y atender consultas.</li>
              <li>Gestionar relaciones comerciales cuando estas se formalicen.</li>
              <li>Atender requerimientos de autoridades competentes y cumplir obligaciones legales.</li>
            </ul>
            <p>
              Cualquier finalidad adicional deberá contar con la autorización
              correspondiente cuando esta sea exigible.
            </p>
          </article>

          <article className={styles.article}>
            <h2>5. Autorización del titular</h2>
            <p>
              Cuando sea legalmente requerida, la recolección y el tratamiento
              de datos personales estarán precedidos de la autorización
              informada, previa y expresa del titular, obtenida mediante los
              mecanismos habilitados por Event Design.
            </p>
            <p>
              El titular podrá consultar esta política antes de enviar sus
              datos a través de los formularios del sitio web.
            </p>
          </article>

          <article className={styles.article}>
            <h2>6. Derechos de los titulares</h2>
            <p>De acuerdo con la normativa aplicable, los titulares podrán:</p>
            <ul>
              <li>Conocer, actualizar y rectificar sus datos personales.</li>
              <li>Solicitar prueba de la autorización otorgada, cuando corresponda.</li>
              <li>Consultar el uso que se ha dado a sus datos.</li>
              <li>Presentar consultas y reclamos relacionados con el tratamiento.</li>
              <li>Solicitar la revocatoria de la autorización o la supresión de sus datos cuando sea procedente conforme a la ley.</li>
              <li>Acudir ante la Superintendencia de Industria y Comercio, una vez agotado el trámite de consulta o reclamo ante el responsable, cuando corresponda.</li>
            </ul>
          </article>

          <article className={styles.article}>
            <h2>7. Consultas y reclamos</h2>
            <p>
              Para ejercer sus derechos, el titular podrá escribir a{" "}
              <a href="mailto:contacto@eventdesign.com.co">
                contacto@eventdesign.com.co
              </a>
              , indicando el motivo de su solicitud y los datos necesarios
              para identificar la información objeto de consulta o reclamo.
            </p>
            <p>
              Las solicitudes serán atendidas conforme a los procedimientos
              y términos establecidos en la legislación colombiana aplicable.
            </p>
          </article>

          <article className={styles.article}>
            <h2>8. Seguridad y confidencialidad</h2>
            <p>
              Corporación Oro Negro S.A.S. deberá aplicar las medidas
              administrativas, técnicas y humanas que correspondan para
              proteger los datos personales frente a pérdida, uso indebido,
              acceso no autorizado o cualquier otra situación contraria a la
              normativa aplicable. Las medidas concretas deberán corresponder
              a los procedimientos efectivamente implementados por la
              sociedad.
            </p>
          </article>

          <article className={styles.article}>
            <h2>9. Conservación de la información</h2>
            <p>
              Los datos se conservarán durante el tiempo que resulte necesario
              para cumplir las finalidades autorizadas y las obligaciones
              legales o contractuales aplicables. Los periodos específicos
              deberán definirse de acuerdo con las actividades y obligaciones
              reales de la sociedad.
            </p>
          </article>

          <article className={styles.article}>
            <h2>10. Modificaciones</h2>
            <p>
              Esta política podrá actualizarse cuando existan cambios
              normativos o modificaciones en las actividades de tratamiento
              de datos personales. La versión vigente deberá estar disponible
              para consulta en este sitio web.
            </p>
          </article>

          <article className={styles.article}>
            <h2>11. Contacto</h2>
            <p>
              Para preguntas relacionadas con esta política o con el
              tratamiento de datos personales, puedes comunicarte a través de:
            </p>
            <ul>
              <li>
                Correo:{" "}
                <a href="mailto:contacto@eventdesign.com.co">
                  contacto@eventdesign.com.co
                </a>
              </li>
              <li>Teléfono: +57 315 113 8422.</li>
              <li>Dirección de contacto: Carrera 38A #25-81, Bogotá, Colombia.</li>
            </ul>
            <p>
              También puedes visitar nuestra página de{" "}
              <Link href="/contacto">contacto</Link>.
            </p>
          </article>

          <div className={styles.documentFooter}>
            <p>
              Esta versión inicial debe ser revisada y aprobada antes de
              considerarse la política definitiva de tratamiento de datos
              personales de Corporación Oro Negro S.A.S.
            </p>
            <Link href="/" className={styles.backLink}>
              Volver al inicio
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
