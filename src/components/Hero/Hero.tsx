
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./Hero.module.css";

const heroImages = [
  "/events/hero-1.jpeg",
  "/events/hero-2.jpeg",
  "/events/hero-3.jpeg",
  "/events/hero-41.jpeg",
];

const Hero = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % heroImages.length);
    }, 4000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section className={styles.hero}>
      <div className={styles.heroCarousel} aria-hidden="true">
        {heroImages.map((image, index) => (
          <div
            key={image}
            className={`${styles.heroSlide} ${
              index === activeIndex ? styles.active : ""
            }`}
          >
            <Image
              src={image}
              alt=""
              fill
              priority={index === 0}
              loading="eager"
              sizes="100vw"
              quality={75}
              className={styles.heroImage}
            />
          </div>
        ))}
      </div>

      <div className={styles.heroContent}>
        <div className={styles.heroInner}>
          <p className={styles.heroEyebrow}>
            ESPECIALISTAS EN EVENTOS CORPORATIVOS PARA EMPRESAS EN BOGOTÁ
          </p>

          <h1 className={styles.heroTitle}>
            Eventos corporativos estratégicos
            <br />
            en Bogotá que elevan la experiencia
            <br />
            de marca
          </h1>

          <p className={styles.heroSubtitle}>
            Diseñamos, producimos y ejecutamos experiencias corporativas
            end-to-end que conectan gastronomía, concepto y logística para
            empresas que buscan resultados reales.
          </p>

          <Link
            href="/cotizar-evento"
            className={styles.heroButton}
          >
            Solicitar propuesta estratégica
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
