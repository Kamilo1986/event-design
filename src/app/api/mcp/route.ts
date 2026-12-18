
import { McpServer, createMcpHandler } from "@modelcontextprotocol/server";
import { z } from "zod";

const SITE_URL = "https://eventdesign.com.co";

const readOnlyAnnotations = {
  readOnlyHint: true,
  destructiveHint: false,
  openWorldHint: false,
};

const handler = createMcpHandler(
  () => {
    const server = new McpServer({
      name: "com.eventdesign/mcp",
      version: "1.0.0",
      title: "Event Design",
      websiteUrl: SITE_URL,
      description:
        "Información pública sobre los servicios de Event Design en Bogotá, Colombia.",
    });

    server.registerTool(
      "get_company_info",
      {
        title: "Información de Event Design",
        description:
          "Consulta información general de Event Design, su actividad, ubicación general y cómo solicitar una cotización.",
        inputSchema: z.object({}),
        annotations: readOnlyAnnotations,
      },
      async () => ({
        content: [
          {
            type: "text",
            text: [
              "# Event Design",
              "",
              "Event Design es una empresa dedicada al diseño, organización y producción integral de eventos y experiencias en Bogotá, Colombia.",
              "",
              "## Servicios",
              `- Eventos corporativos: ${SITE_URL}/eventos-corporativos`,
              `- Experiencias gastronómicas: ${SITE_URL}/experiencias-gastronomicas`,
              `- Experiencias de café: ${SITE_URL}/experiencias-de-cafe`,
              `- Event Wedding: ${SITE_URL}/event-wedding`,
              "",
              "## Cotizaciones",
              `Para solicitar información o cotizar un evento, visita: ${SITE_URL}/cotizar-evento`,
              "",
              `Sitio web: ${SITE_URL}`,
            ].join("\n"),
          },
        ],
      })
    );

    server.registerTool(
      "get_corporate_events",
      {
        title: "Eventos corporativos",
        description:
          "Consulta información y la página oficial del servicio de eventos corporativos de Event Design.",
        inputSchema: z.object({}),
        annotations: readOnlyAnnotations,
      },
      async () => ({
        content: [
          {
            type: "text",
            text: [
              "# Eventos corporativos",
              "",
              "Event Design ofrece servicios de diseño, organización y producción de eventos corporativos.",
              "",
              `Consulta la información del servicio en: ${SITE_URL}/eventos-corporativos`,
              "",
              `Para solicitar información o cotizar: ${SITE_URL}/cotizar-evento`,
            ].join("\n"),
          },
        ],
      })
    );

    server.registerTool(
      "get_gastronomic_experiences",
      {
        title: "Experiencias gastronómicas",
        description:
          "Consulta información y la página oficial de las experiencias gastronómicas de Event Design.",
        inputSchema: z.object({}),
        annotations: readOnlyAnnotations,
      },
      async () => ({
        content: [
          {
            type: "text",
            text: [
              "# Experiencias gastronómicas",
              "",
              "Event Design ofrece experiencias gastronómicas como parte de sus servicios para eventos.",
              "",
              `Consulta la información del servicio en: ${SITE_URL}/experiencias-gastronomicas`,
              "",
              `Para solicitar información o cotizar: ${SITE_URL}/cotizar-evento`,
            ].join("\n"),
          },
        ],
      })
    );

    server.registerTool(
      "get_coffee_experiences",
      {
        title: "Experiencias de café",
        description:
          "Consulta información y la página oficial de las experiencias de café de Event Design.",
        inputSchema: z.object({}),
        annotations: readOnlyAnnotations,
      },
      async () => ({
        content: [
          {
            type: "text",
            text: [
              "# Experiencias de café",
              "",
              "Event Design cuenta con una línea de experiencias de café.",
              "",
              `Consulta la información del servicio en: ${SITE_URL}/experiencias-de-cafe`,
              "",
              `Para solicitar información o cotizar: ${SITE_URL}/cotizar-evento`,
            ].join("\n"),
          },
        ],
      })
    );

    server.registerTool(
      "get_wedding_events",
      {
        title: "Event Wedding",
        description:
          "Consulta información y la página oficial del servicio Event Wedding de Event Design.",
        inputSchema: z.object({}),
        annotations: readOnlyAnnotations,
      },
      async () => ({
        content: [
          {
            type: "text",
            text: [
              "# Event Wedding",
              "",
              "Event Design cuenta con una línea de servicios Event Wedding.",
              "",
              `Consulta la información del servicio en: ${SITE_URL}/event-wedding`,
              "",
              `Para solicitar información o cotizar: ${SITE_URL}/cotizar-evento`,
            ].join("\n"),
          },
        ],
      })
    );

    return server;
  },
  {
    legacy: "stateless",
  }
);

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const host = request.headers.get("host")?.toLowerCase().split(":")[0];

  const allowedHosts = new Set([
    "eventdesign.com.co",
    "www.eventdesign.com.co",
    "localhost",
    "127.0.0.1",
  ]);

  if (!host || !allowedHosts.has(host)) {
    return new Response("Forbidden", { status: 403 });
  }

  const origin = request.headers.get("origin");

  if (origin) {
    const allowedOrigins = new Set([
      "https://eventdesign.com.co",
      "https://www.eventdesign.com.co",
      "http://localhost:3000",
      "http://127.0.0.1:3000",
    ]);

    if (!allowedOrigins.has(origin)) {
      return new Response("Forbidden", { status: 403 });
    }
  }

  return handler.fetch(request);
}

export async function GET() {
  return new Response("MCP endpoint: use POST with the Streamable HTTP transport.", {
    status: 405,
    headers: { Allow: "POST" },
  });
}
