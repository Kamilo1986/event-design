
import Image from "next/image";
import styles from "./QRBanner.module.css";

interface QRItem {
  id: number;
  src: string;
  alt: string;
  label: string;
  link: string;
}

const qrData: QRItem[] = [
  {
    id: 1,
    src: "/qrs/qr1.webp",
    alt: "Código QR de Sabores del Desierto",
    label: "SABORES DEL DESIERTO",
    link: "https://tinyurl.com/m2wnkma6",
  },
  {
    id: 2,
    src: "/qrs/qr2.webp",
    alt: "Código QR de Arroces Internacionales",
    label: "ARROCES INTERNACIONALES",
    link: "https://tinyurl.com/Arroces-internacionales",
  },
  {
    id: 3,
    src: "/qrs/qr3.webp",
    alt: "Código QR de Asia",
    label: "ASIA",
    link: "https://tinyurl.com/mu4xphaa",
  },
  {
    id: 4,
    src: "/qrs/qr4.webp",
    alt: "Código QR de Mediterránea",
    label: "MEDITERRANEA",
    link: "https://tinyurl.com/5385kbm6",
  },
  {
    id: 5,
    src: "/qrs/qr5.webp",
    alt: "Código QR de Brunch Típico",
    label: "BRUNCH TIPICO",
    link: "https://tinyurl.com/brunchtipico",
  },
  {
    id: 6,
    src: "/qrs/qr6.webp",
    alt: "Código QR de México Lindo y Querido",
    label: "MEXICO LINDO Y QUERIDO",
    link: "https://tinyurl.com/4kp2dcr7",
  },
  {
    id: 7,
    src: "/qrs/qr7.webp",
    alt: "Código QR de La Dolce Vita",
    label: "LA DOLCE VITA TE ESPERA",
    link: "https://tinyurl.com/362nnrc7",
  },
  {
    id: 8,
    src: "/qrs/qr8.webp",
    alt: "Código QR de El Arte a la Parrilla",
    label: "EL ARTE A LA PARRILLA",
    link: "https://tinyurl.com/y9cctnwt",
  },
  {
    id: 9,
    src: "/qrs/qr9.webp",
    alt: "Código QR de Mixología",
    label: "MIXOLOGIA",
    link: "https://tinyurl.com/yxcanhcy",
  },
  {
    id: 10,
    src: "/qrs/qr10.webp",
    alt: "Código QR de Gastro-Drinks",
    label: "GASTRO-DRINKS",
    link: "https://tinyurl.com/3yrs9wpw",
  },
  {
    id: 12,
    src: "/qrs/qr12.webp",
    alt: "Código QR de Coffee Experience",
    label: "COFFEE EXPERIENCE",
    link: "https://tinyurl.com/2hdajzj6",
  },
];

export default function QRBanner() {
  const duplicatedQR = [...qrData, ...qrData];

  return (
    <section
      id="QRBanner"
      className={styles.qrBanner}
      aria-labelledby="qr-title"
    >
      {/* Fondo de partículas */}
      <div className={styles.particles} aria-hidden="true" />

      <div className={styles.qrContent}>
        <h2 id="qr-title">
          ¿Quieres conocer más sobre nosotros?
        </h2>

        <p>👇 Escanea o haz clic en nuestros QR 👇</p>

        {/* Carrusel infinito */}
        <div className={styles.qrCarousel}>
          <div className={styles.qrTrack}>
            {duplicatedQR.map((qr, index) => (
              <a
                key={`${qr.id}-${index}`}
                href={qr.link}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.qrCard}
                aria-label={`Abrir catálogo: ${qr.label}`}
              >
                <span className={styles.qrLabel}>
                  {qr.label}
                </span>

                <Image
                  src={qr.src}
                  alt={qr.alt}
                  width={220}
                  height={220}
                  sizes="(max-width: 768px) 140px, 220px"
                  className={styles.qrImage}
                  loading="lazy"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
