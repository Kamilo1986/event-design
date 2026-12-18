"use client";

import styles from "./Footer.module.css";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (
      command: string,
      eventName: string,
      parameters?: Record<string, unknown>
    ) => void;
  }
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V21h3.4Z"
      />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2a9.8 9.8 0 0 0-8.4 14.9L2.3 22l5.2-1.4A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3.1.8.8-3-.2-.3A8 8 0 1 1 12 20Zm4.4-6c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1-.2.2-.6.8-.8.9-.1.2-.3.2-.5.1-.2-.1-1-.4-1.9-1.2-.7-.6-1.2-1.4-1.3-1.6-.1-.2 0-.3.1-.5l.4-.4c.1-.1.2-.3.3-.4.1-.2 0-.3 0-.4l-.7-1.7c-.2-.4-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.2.9 2.3c.1.2 1.6 2.5 3.9 3.4 2.3.9 2.3.6 2.7.6.4-.1 1.4-.6 1.6-1.1.2-.5.2-1 .1-1.1-.1-.1-.3-.2-.5-.3Z"
      />
    </svg>
  );
}

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handlePhoneClick = () => {
    window.gtag?.("event", "click_telefono_footer", {
      event_category: "Contacto",
      event_label: "Telefono footer",
    });

    window.dataLayer = window.dataLayer || [];

    window.dataLayer.push({
      event: "click_telefono_footer",
    });
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.footerContainer}>
        <div className={styles.footerGrid}>
          {/* COLUMNA 1: MARCA */}
          <div className={styles.footerColumn}>
            <h2 className={styles.brandTitle}>Event Design</h2>

            <p className={styles.brandDescription}>
              Producción estratégica de eventos empresariales,
              catering corporativo y activaciones de marca.
              Más de 20 años creando experiencias memorables
              para compañías y organizaciones.
            </p>

            <p className={styles.brandDescription}>
              Event Design es el nombre comercial de Corporación Oro Negro S.A.S.
            </p>
          </div>

          {/* COLUMNA 2: SERVICIOS */}
          <div className={styles.footerColumn}>
            <h3 className={styles.columnTitle}>Servicios</h3>

            <ul className={styles.footerLinks}>
              <li>
                <a href="/eventos-corporativos">Eventos corporativos</a>
              </li>
              <li>
                <a href="/experiencias-gastronomicas">Experiencias gastronómicas</a>
              </li>
              <li>
                <a href="/experiencias-de-cafe">Experiencias de café</a>
              </li>
              <li>
                <a href="/event-wedding">Event Wedding</a>
              </li>
              <li>
                <a href="/cotizar-evento">Cotizar evento</a>
              </li>
            </ul>
          </div>

          {/* COLUMNA 3: CONTACTO */}
          <div className={styles.footerColumn}>
            <h3 className={styles.columnTitle}>Contacto</h3>

            <div className={styles.contactItem}>
              <span aria-hidden="true">📧</span>
              <a
                href="mailto:contacto@eventdesign.com.co?subject=Solicitud%20de%20evento%20empresarial"
                aria-label="Enviar correo para cotizar evento empresarial"
              >
                contacto@eventdesign.com.co
              </a>
            </div>

            <div className={styles.contactItem}>
              <span aria-hidden="true">📞</span>
              <a
                href="tel:+573151138422"
                aria-label="Llamar para cotizar evento empresarial"
                onClick={handlePhoneClick}
              >
                +57 315 113 8422
              </a>
            </div>

            <div className={styles.contactItem}>
              <span className={styles.whatsappInlineIcon}>
                <WhatsAppIcon />
              </span>
              <a
                href="https://wa.me/573151138422?text=Hola,%20quiero%20cotizar%20un%20evento%20empresarial."
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Cotizar evento empresarial por WhatsApp"
              >
                Cotizar por WhatsApp
              </a>
            </div>

            <div className={styles.socialIcons}>
              <a
                href="https://www.instagram.com/eventdesign.em"
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.socialLink} ${styles.instagram}`}
                aria-label="Instagram Event Design"
              >
                <InstagramIcon />
              </a>

              <a
                href="https://www.facebook.com/share/14UjDR6DVdp/"
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.socialLink} ${styles.facebook}`}
                aria-label="Facebook Event Design"
              >
                <FacebookIcon />
              </a>
            </div>
          </div>

          {/* COLUMNA 4: INFORMACIÓN */}
          <div className={styles.footerColumn}>
            <h3 className={styles.columnTitle}>Información</h3>

            <ul className={styles.footerLinks}>
              <li>
                <a href="/nosotros">Nosotros</a>
              </li>
              <li>
                <a href="/contacto">Contacto</a>
              </li>
              <li>
                <a href="/terminos-y-condiciones">Términos y condiciones</a>
              </li>
              <li>
                <a href="/politica-de-tratamiento-de-datos">
                  Política de tratamiento de datos
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.footerDivider} />

        <div className={styles.footerCopyright}>
          © {currentYear} Event Design · Producción de eventos y catering corporativo
        </div>
      </div>
    </footer>
  );
}


