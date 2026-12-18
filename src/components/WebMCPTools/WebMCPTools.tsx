"use client";

import { useWebMCP } from "use-webmcp-tool";

const SITE_URL = "https://eventdesign.com.co";

const inputSchema = {
  type: "object",
  properties: {},
  additionalProperties: false,
};

const annotations = {
  readOnlyHint: true,
  consequentialHint: false,
  untrustedContentHint: false,
};

export default function WebMCPTools() {
  useWebMCP({
    name: "get_company_info",
    description:
      "Consulta información general, ubicación, datos de contacto y servicios de Event Design en Bogotá, Colombia.",
    inputSchema,
    annotations,
    execute: async () =>
      [
        "# Event Design",
        "",
        "Empresa dedicada al diseño, organización y producción integral de eventos y experiencias en Bogotá, Colombia.",
        "",
        "Teléfono: +57 315 113 8422",
        "Correo: contacto@eventdesign.com.co",
        "Dirección: Carrera 38A # 25-81, Bogotá, Colombia",
        "",
        "Servicios:",
        `- Eventos corporativos: ${SITE_URL}/eventos-corporativos`,
        `- Experiencias gastronómicas: ${SITE_URL}/experiencias-gastronomicas`,
        `- Experiencias de café: ${SITE_URL}/experiencias-de-cafe`,
        `- Event Wedding: ${SITE_URL}/event-wedding`,
        "",
        `Cotizaciones: ${SITE_URL}/cotizar-evento`,
        `Sitio web: ${SITE_URL}`,
      ].join("\n"),
  });

  useWebMCP({
    name: "get_corporate_events",
    description:
      "Consulta información sobre los servicios de diseño, organización y producción de eventos corporativos.",
    inputSchema,
    annotations,
    execute: async () =>
      `Event Design ofrece servicios de diseño, organización y producción de eventos corporativos. Información oficial: ${SITE_URL}/eventos-corporativos`,
  });

  useWebMCP({
    name: "get_gastronomic_experiences",
    description:
      "Consulta información sobre las experiencias gastronómicas de Event Design.",
    inputSchema,
    annotations,
    execute: async () =>
      `Event Design ofrece experiencias gastronómicas para eventos. Información oficial: ${SITE_URL}/experiencias-gastronomicas`,
  });

  useWebMCP({
    name: "get_coffee_experiences",
    description:
      "Consulta información sobre las experiencias de café de Event Design.",
    inputSchema,
    annotations,
    execute: async () =>
      `Event Design ofrece experiencias de café. Información oficial: ${SITE_URL}/experiencias-de-cafe`,
  });

  useWebMCP({
    name: "get_wedding_events",
    description:
      "Consulta información sobre los servicios Event Wedding de Event Design.",
    inputSchema,
    annotations,
    execute: async () =>
      `Event Design ofrece servicios Event Wedding. Información oficial: ${SITE_URL}/event-wedding`,
  });

  return null;
}
