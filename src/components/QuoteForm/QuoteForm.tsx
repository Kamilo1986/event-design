"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import styles from "./QuoteForm.module.css";

interface QuoteFormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  guests: string;
  city: string;
  details: string;
  website: string;
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

const initialFormData: QuoteFormData = {
  name: "",
  company: "",
  email: "",
  phone: "",
  eventType: "",
  eventDate: "",
  guests: "",
  city: "",
  details: "",
  website: "",
};


export default function QuoteForm() {
  const [formData, setFormData] =
    useState<QuoteFormData>(initialFormData);

  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  function handleChange(
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (loading) return;

    if (!consent) {
      setErrorMessage(
        "Debes autorizar el tratamiento de tus datos para continuar."
      );
      return;
    }

    setLoading(true);
    setErrorMessage("");

    try {
      const payload = {
        nombre: formData.name.trim(),
        email: formData.email.trim(),
        telefono: formData.phone.trim(),
        tipoEvento: formData.eventType,
        cantidad: formData.guests,
        descripcion: formData.details.trim(),
        company: formData.company.trim(),
        eventDate: formData.eventDate,
        city: formData.city.trim(),
        origen: "cotizar_evento",
        consent,
        website: formData.website,
      };

      const response = await fetch("/api/send-quote", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.success) {
        throw new Error(
          data?.message || "No fue posible enviar tu solicitud."
        );
      }

      window.dataLayer = window.dataLayer || [];

      window.dataLayer.push({
        event: "formulario_enviado",
        formulario: "cotizar_evento",
      });

      setFormData(initialFormData);
      setConsent(false);
      setSubmitted(true);
    } catch (error) {
      console.error("Error al enviar la cotización:", error);

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Error de conexión. Intenta nuevamente."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="solicitud" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.intro}>
          <span className={styles.eyebrow}>CUÉNTANOS TU IDEA</span>

          <h2>Diseñemos algo extraordinario.</h2>

          <p>
            Comparte los detalles de tu evento. Con esta información
            podremos entender mejor lo que necesitas y preparar una
            propuesta acorde con tu idea.
          </p>

          <div className={styles.note}>
            <span className={styles.noteMark}>ED</span>

            <div>
              <strong>Una experiencia hecha a tu medida</strong>
              <span>
                Cada detalle cuenta. Queremos conocer el tuyo.
              </span>
            </div>
          </div>
        </div>

        <div className={styles.formCard}>
          {submitted ? (
            <div className={styles.feedback} role="status" aria-live="polite">
              <span className={styles.successIcon}>✓</span>

              <h3>¡Gracias por confiar en Event Design!</h3>

              <p>
                Hemos recibido tu solicitud correctamente. Nuestro equipo
                se pondrá en contacto contigo para conocer más detalles
                de tu evento.
              </p>

              <button
                type="button"
                className={styles.submitButton}
                onClick={() => setSubmitted(false)}
              >
                Enviar otra solicitud
              </button>
            </div>
          ) : (
            <>
              <div className={styles.formHeader}>
                <span>FORMULARIO DE COTIZACIÓN</span>
                <p>Completa la información de tu evento.</p>
              </div>

              <form className={styles.form} onSubmit={handleSubmit}>
                {/* Campo invisible para detectar envíos automatizados */}
                <div
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    width: "1px",
                    height: "1px",
                    padding: 0,
                    margin: "-1px",
                    overflow: "hidden",
                    clip: "rect(0, 0, 0, 0)",
                    whiteSpace: "nowrap",
                    border: 0,
                  }}
                >
                  <label htmlFor="website">
                    No completar este campo
                  </label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    value={formData.website}
                    onChange={handleChange}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="name">Nombre completo *</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Tu nombre"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="company">Empresa</label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    placeholder="Nombre de tu empresa"
                    autoComplete="organization"
                    value={formData.company}
                    onChange={handleChange}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="email">Correo electrónico *</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="correo@ejemplo.com"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="phone">Teléfono / WhatsApp *</label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+57 300 000 0000"
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="eventType">Tipo de evento *</label>
                  <select
                    id="eventType"
                    name="eventType"
                    value={formData.eventType}
                    onChange={handleChange}
                    required
                  >
                    <option value="" disabled>
                      Selecciona una opción
                    </option>
                    <option value="corporativo">
                      Evento corporativo
                    </option>
                    <option value="gastronomico">
                      Experiencia gastronómica
                    </option>
                    <option value="cafe">Experiencia de café</option>
                    <option value="wedding">Boda</option>
                    <option value="otro">Otro tipo de evento</option>
                  </select>
                </div>

                <div className={styles.field}>
                  <label htmlFor="eventDate">Fecha del evento</label>
                  <input
                    id="eventDate"
                    name="eventDate"
                    type="date"
                    value={formData.eventDate}
                    onChange={handleChange}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="guests">
                    Número aproximado de invitados
                  </label>
                  <input
                    id="guests"
                    name="guests"
                    type="number"
                    min="1"
                    placeholder="Ej. 100"
                    value={formData.guests}
                    onChange={handleChange}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="city">
                    Ciudad donde se realizará *
                  </label>
                  <input
                    id="city"
                    name="city"
                    type="text"
                    placeholder="Ciudad"
                    autoComplete="address-level2"
                    value={formData.city}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className={`${styles.field} ${styles.fullWidth}`}>
                  <label htmlFor="details">
                    Cuéntanos sobre tu evento *
                  </label>
                  <textarea
                    id="details"
                    name="details"
                    rows={4}
                    placeholder="¿Qué tienes en mente? Cuéntanos los detalles, necesidades o ideas que quieras compartir."
                    value={formData.details}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className={`${styles.consent} ${styles.fullWidth}`}>
                  <label>
                    <input
                      type="checkbox"
                      name="consent"
                      checked={consent}
                      onChange={(event) =>
                        setConsent(event.target.checked)
                      }
                      required
                    />
                    <span>
                      Autorizo a Corporación Oro Negro S.A.S., que opera
                      comercialmente como Event Design, a tratar mis datos
                      personales para gestionar esta solicitud de cotización
                      y contactarme en relación con ella. Declaro que he
                      podido consultar la{" "}
                      <Link href="/politica-de-tratamiento-de-datos">
                        Política de tratamiento de datos personales
                      </Link>{" "}
                      y los{" "}
                      <Link href="/terminos-y-condiciones">
                        Términos y condiciones
                      </Link>
                      . *
                    </span>
                  </label>
                </div>

                {errorMessage && (
                  <p
                    role="alert"
                    style={{
                      gridColumn: "1 / -1",
                      margin: 0,
                      padding: "12px 14px",
                      borderRadius: "4px",
                      background: "#fff1f1",
                      color: "#a32323",
                      fontSize: "12px",
                    }}
                  >
                    {errorMessage}
                  </p>
                )}

                <div className={styles.formFooter}>
                  <span>* Campos obligatorios</span>

                  <Link
                    href="/terminos-y-condiciones"
                    className={styles.termsButton}
                  >
                    Leer términos y condiciones
                  </Link>

                  <button
                    className={styles.submitButton}
                    disabled={loading}
                  >
                    {loading ? "Enviando..." : "Enviar solicitud"}
                    {!loading && <span>→</span>}
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

