
"use client";

import styles from "./WhatsappButton.module.css";

const WHATSAPP_URL =
  "https://wa.me/573151138422?text=Hola,%20quiero%20cotizar%20un%20evento%20con%20ustedes%20¿Me%20pueden%20enviar%20información%20y%20opciones%20disponibles?";

export default function WhatsappButton() {
  const handleWhatsappClick = () => {
    window.dataLayer = window.dataLayer || [];

    window.dataLayer.push({
      event: "click_whatsapp_floating",
      origen: "boton_flotante",
    });

    window.open(WHATSAPP_URL, "_blank", "noopener,noreferrer");
  };

  return (
    <a
      href={WHATSAPP_URL}
      onClick={(event) => {
        event.preventDefault();
        handleWhatsappClick();
      }}
      className={styles.whatsapp}
      aria-label="Cotizar evento corporativo por WhatsApp"
      target="_blank"
      rel="noopener noreferrer"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        className={styles.whatsappIcon}
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M20.52 3.48A11.87 11.87 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.15 1.6 5.96L.05 24l6.27-1.64a11.9 11.9 0 0 0 5.75 1.47h.01c6.58 0 11.93-5.35 11.93-11.93 0-3.19-1.24-6.19-3.49-8.42ZM12.08 21.8h-.01a9.88 9.88 0 0 1-5.03-1.37l-.36-.21-3.72.97.99-3.63-.23-.37a9.85 9.85 0 0 1-1.51-5.26c0-5.45 4.43-9.88 9.88-9.88a9.8 9.8 0 0 1 6.99 2.9 9.8 9.8 0 0 1 2.89 6.99c0 5.45-4.43 9.88-9.89 9.88Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.49-.9-.8-1.5-1.78-1.67-2.08-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.48-.5-.67-.51h-.57c-.2 0-.52.08-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.09 4.49.71.31 1.27.49 1.7.63.71.23 1.35.2 1.86.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35Z" />
      </svg>

      <span className={styles.whatsappTooltip}>
        Cotiza tu evento ahora
      </span>
    </a>
  );
}
