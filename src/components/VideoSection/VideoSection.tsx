import styles from "./VideoSection.module.css";

export default function VideoSection() {
  return (
    <section
      id="video"
      className={styles.videoSection}
      aria-labelledby="video-title"
    >
      <div className={styles.videoWrapper}>
        <h2 id="video-title" className={styles.videoTitle}>
          <span>
            Así Diseñamos Experiencias para Empresas 
          </span>{" "}
          <span className={styles.experienceText}>
            Vive la experiencia Event Design
          </span>
        </h2>

        <div className={styles.videoFrame}>
          <video
            controls
            preload="metadata"
            width="100%"
            height="420"
            poster="/images/video-thumbnail.jpg"
            playsInline
          >
            <source
              src="/video/eventdesign.mp4"
              type="video/mp4"
            />
            Tu navegador no soporta video HTML5.
          </video>
        </div>
      </div>
    </section>
  );
}
