
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./ServiceCards.module.css";

interface Service {
  id: number;
  title: string;
  description: string;
  images: string[];
  whatsappMessage: string;
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

const servicesData: Service[] = [
  {
    id: 1,
    title: "🥐 Desayunos",
    description:
      "Servicio de catering para desayunos empresariales con panadería artesanal, opciones saludables y presentación ejecutiva.",
    images: [
      "/services/breakfasts/desayuno1.webp",
      "/services/breakfasts/desayuno2.webp",
      "/services/breakfasts/desayuno3.webp",
    ],
    whatsappMessage: "Hola, quiero cotizar un Desayuno 🥐",
  },
  {
    id: 2,
    title: "🥟 Pasabocas",
    description:
      "Selección de pasabocas gourmet y bocados salados ideales para lanzamientos, reuniones y celebraciones empresariales.",
    images: [
      "/services/appetizers/pasabocas1.webp",
      "/services/appetizers/pasabocas2.webp",
      "/services/appetizers/pasabocas3.webp",
    ],
    whatsappMessage:
      "Hola, quiero cotizar Pasabocas para un evento 🥟",
  },
  {
    id: 3,
    title: "🍽️ Catering Premium",
    description:
      "Propuesta culinaria diseñada por chefs profesionales con estaciones en vivo, menús personalizados y montaje de alto nivel.",
    images: [
      "/services/gastronomy/gastro1.webp",
      "/services/gastronomy/gastro2.webp",
      "/services/gastronomy/gastro3.webp",
    ],
    whatsappMessage:
      "Hola, quiero una Experiencia Gastronómica 🍽️",
  },
  {
    id: 4,
    title: "🍸 Coctelería",
    description:
      "Servicio de bar móvil con mixología profesional, cartas personalizadas y montaje premium para eventos sociales y empresariales.",
    images: [
      "/services/cocktails/coctel1.webp",
      "/services/cocktails/coctel2.webp",
      "/services/cocktails/coctel3.webp",
    ],
    whatsappMessage:
      "Hola, quiero cotizar servicio de Coctelería 🍸",
  },
  {
    id: 5,
    title: "☕ Experiencias de Café",
    description:
      "Estaciones de café con baristas profesionales, métodos artesanales y presentación temática.",
    images: [
      "/services/coffee/cafe1.webp",
      "/services/coffee/cafe2.webp",
      "/services/coffee/cafe3.webp",
    ],
    whatsappMessage:
      "Hola, quiero una Experiencia de Café ☕",
  },
  {
    id: 6,
    title: "🍴 Servicio Integral",
    description:
      "Planeación y ejecución completa del servicio de catering para eventos de gran formato, incluyendo logística, montaje y coordinación.",
    images: [
      "/services/corporate/corporativo1.webp",
      "/services/corporate/corporativo2.webp",
      "/services/corporate/corporativo3.webp",
    ],
    whatsappMessage:
      "Hola, quiero cotizar un evento Corporativo 🏢",
  },
];

export default function ServiceCards() {
  const [activeId, setActiveId] = useState<number | null>(null);
  const [currentImage, setCurrentImage] = useState<
    Record<number, number>
  >({});

  // Carrusel automático de la tarjeta abierta
  useEffect(() => {
    if (activeId === null) return;

    const interval = window.setInterval(() => {
      setCurrentImage((previous) => {
        const service = servicesData.find(
          (item) => item.id === activeId
        );

        if (!service) return previous;

        const total = service.images.length;

        return {
          ...previous,
          [activeId]: ((previous[activeId] ?? 0) + 1) % total,
        };
      });
    }, 3000);

    return () => window.clearInterval(interval);
  }, [activeId]);

  // Abrir o cerrar tarjeta
  const toggleCard = (id: number) => {
    if (activeId === id) {
      setActiveId(null);
      return;
    }

    setCurrentImage((previous) => ({
      ...previous,
      [id]: 0,
    }));

    setActiveId(id);
  };

  // Cotización por WhatsApp
  const handleWhatsappClick = (service: Service) => {
    window.dataLayer = window.dataLayer || [];

    window.dataLayer.push({
      event: "click_whatsapp_service",
      servicio: service.title,
    });

    const url = `https://wa.me/573151138422?text=${encodeURIComponent(
      service.whatsappMessage
    )}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      className={styles.servicecardsSection}
      aria-labelledby="servicecards-title"
    >
      <div className={styles.servicecardsWrapper}>

        <h2
          id="servicecards-title"
          className={styles.sectionTitle}
        >
          Servicios de catering y propuestas gastronómicas para eventos empresariales
        </h2>

        <div className={styles.servicesGrid}>
          {servicesData.map((service) => {
            const isActive = activeId === service.id;
            const imageIndex = currentImage[service.id] ?? 0;

            return (
              <article
                key={service.id}
                className={styles.serviceColumn}
              >
                <div className={styles.cardBox}>

                  {/* Encabezado desplegable */}
                  <button
                    type="button"
                    className={styles.cardHeader}
                    onClick={() => toggleCard(service.id)}
                    aria-expanded={isActive}
                    aria-controls={`service-content-${service.id}`}
                  >
                    <span className={styles.cardTitle}>
                      {service.title}
                    </span>

                    <span className={styles.toggleIcon}>
                      {isActive ? "−" : "+"}
                    </span>
                  </button>

                  {/* Contenido desplegable */}
                  {isActive && (
                    <div
                      id={`service-content-${service.id}`}
                      className={styles.cardContent}
                    >
                      <div className={styles.carouselBox}>
                        <Image
                          key={service.images[imageIndex]}
                          src={service.images[imageIndex]}
                          alt={`${service.title} para eventos`}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className={styles.carouselImage}
                        />
                      </div>

                      <p className={styles.serviceDescription}>
                        {service.description}
                      </p>

                      <button
                        type="button"
                        className={styles.whatsappButton}
                        onClick={() =>
                          handleWhatsappClick(service)
                        }
                      >
                        Cotizar por WhatsApp
                      </button>
                    </div>
                  )}

                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
