
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./ClientLogos.module.css";

const clientLogos = [
  { src: "/clients/logo1.webp", featured: true, name: "Cliente corporativo 1" },
  { src: "/clients/logo2.webp", featured: false, name: "Cliente corporativo 2" },
  { src: "/clients/logo3.webp", featured: true, name: "Cliente corporativo 3" },
  { src: "/clients/logo4.webp", featured: false, name: "Cliente corporativo 4" },
  { src: "/clients/logo5.webp", featured: false, name: "Cliente corporativo 5" },
  { src: "/clients/logo6.webp", featured: true, name: "Cliente corporativo 6" },
  { src: "/clients/logo7.webp", featured: false, name: "Cliente corporativo 7" },
  { src: "/clients/logo8.webp", featured: true, name: "Cliente corporativo 8" },
  { src: "/clients/logo10.webp", featured: true, name: "Cliente corporativo 10" },
  { src: "/clients/logo11.webp", featured: true, name: "Cliente corporativo 11" },
];

const duplicatedLogos = [...clientLogos, ...clientLogos];

export default function ClientLogos() {
  const sectionRef = useRef<HTMLElement | null>(null);

  const [experiences, setExperiences] = useState(0);
  const [production, setProduction] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    let animationFrame: number | null = null;
    let animationId = 0;

    const duration = 2000;

    const animateCounters = () => {
      const currentAnimation = ++animationId;

      if (animationFrame !== null) {
        cancelAnimationFrame(animationFrame);
      }

      setExperiences(0);
      setProduction(0);

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReducedMotion) {
        setExperiences(1250);
        setProduction(360);
        return;
      }

      const startTime = performance.now();

      const updateCounters = (currentTime: number) => {
        if (currentAnimation !== animationId) return;

        const progress = Math.min(
          (currentTime - startTime) / duration,
          1
        );

        const easedProgress = 1 - Math.pow(1 - progress, 3);

        setExperiences(Math.floor(easedProgress * 1250));
        setProduction(Math.floor(easedProgress * 360));

        if (progress < 1) {
          animationFrame = requestAnimationFrame(updateCounters);
        } else {
          setExperiences(1250);
          setProduction(360);
          animationFrame = null;
        }
      };

      animationFrame = requestAnimationFrame(updateCounters);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          animateCounters();
        } else {
          animationId++;

          if (animationFrame !== null) {
            cancelAnimationFrame(animationFrame);
            animationFrame = null;
          }

          setExperiences(0);
          setProduction(0);
        }
      },
      {
        threshold: 0.35,
      }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
      animationId++;

      if (animationFrame !== null) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className={styles.clientsSection}
      aria-labelledby="clientes-title"
    >
      <div className={styles.container}>

        <h2 id="clientes-title" className={styles.clientsTitle}>
          Empresas y marcas que confían en Event Design
        </h2>

        {/* Carrusel de logotipos */}
        <div className={styles.clientsSlider}>
          <div className={styles.clientsTrack}>
            {duplicatedLogos.map((logo, index) => (
              <div
                key={`${logo.src}-${index}`}
                className={`${styles.clientItem} ${
                  logo.featured ? styles.featured : ""
                }`}
              >
                <Image
                  src={logo.src}
                  alt={`Logo cliente ${logo.name}`}
                  width={180}
                  height={90}
                  sizes="180px"
                  loading="lazy"
                  className={styles.clientImage}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Franja de autoridad */}
        <div className={styles.authorityBar}>

          <div className={styles.authorityItem}>
            <span className={styles.authorityNumber}>
              +{experiences}
            </span>
            <p>Experiencias corporativas producidas</p>
          </div>

          <div className={styles.authorityItem}>
            <span className={styles.authorityNumber}>
              Más de 100
            </span>
            <p>Empresas confían en nuestra metodología</p>
          </div>

          <div className={styles.authorityItem}>
            <span className={styles.authorityNumber}>
              {production}°
            </span>
            <p>Producción integral end-to-end</p>
          </div>

        </div>
      </div>
    </section>
  );
}
