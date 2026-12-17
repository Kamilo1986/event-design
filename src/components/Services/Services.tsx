
"use client";

import styles from "./Services.module.css";

interface Service {
  title: string;
  description: string;
  whatsappMessage: string;
}

const services: Service[] = [
  {
    title: "Experiencias Gastronómicas para Eventos Corporativos",
    description:
      "Desarrollamos experiencias gastronómicas corporativas diseñadas para fortalecer la imagen de marca y generar recordación en eventos empresariales y activaciones estratégicas.",
    whatsappMessage:
      "Hola, quiero más información sobre sus Experiencias Gastronómicas.",
  },
  {
    title: "Organización de Eventos Corporativos en Bogotá",
    description:
      "Diseñamos y producimos eventos corporativos en Bogotá para empresas y marcas que buscan impacto estratégico, posicionamiento y experiencias memorables.",
    whatsappMessage:
      "Hola, quiero más información sobre sus Eventos Corporativos.",
  },
  {
    title: "Producción de Eventos Empresariales y Megaeventos",
    description:
      "Ofrecemos producción integral de eventos empresariales y megaeventos con logística avanzada, montaje profesional y ejecución de alto nivel para marcas y compañías.",
    whatsappMessage:
      "Hola, quiero más información sobre Producción Empresarial y Megaeventos.",
  },
];

export default function Services() {
  const handleWhatsappClick = (service: Service) => {
    // Conversión de Google Ads
    if (window.gtag) {
      window.gtag("event", "conversion", {
        send_to: "AW-17856491630/7Pl1CMqOhYbEO7g0cJC",
        value: 1.0,
        currency: "COP",
      });
    }

    // Evento para Google Tag Manager
    window.dataLayer = window.dataLayer || [];

    window.dataLayer.push({
      event: "click_servicio",
      servicio: service.title,
    });

    // Mensaje individual por servicio
    const url = `https://wa.me/573151138422?text=${encodeURIComponent(
      service.whatsappMessage
    )}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="services"
      className={styles.servicesSection}
      aria-labelledby="services-title"
    >
      <div className={styles.servicesContainer}>
        <h2 id="services-title" className={styles.servicesTitle}>
          Servicios de Catering y producción de eventos corporativos en Bogotá
        </h2>

        <div className={styles.servicesGrid}>
          {services.map((service) => (
            <div className={styles.serviceColumn} key={service.title}>
              <button
                type="button"
                className={styles.serviceCard}
                onClick={() => handleWhatsappClick(service)}
                aria-label={`Solicitar información sobre ${service.title} por WhatsApp`}
              >
                <div className={styles.cardBody}>
                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <small>
                    Hablar con asesor especializado →
                  </small>
                </div>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
