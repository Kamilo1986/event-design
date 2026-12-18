
const markdownContent = `# Event Design

Event Design es una empresa dedicada al diseño, organización y producción integral de eventos y experiencias en Bogotá, Colombia.

## Servicios

- [Eventos corporativos](https://eventdesign.com.co/eventos-corporativos)
- [Experiencias gastronómicas](https://eventdesign.com.co/experiencias-gastronomicas)
- [Experiencias de café](https://eventdesign.com.co/experiencias-de-cafe)
- [Event Wedding](https://eventdesign.com.co/event-wedding)

## Cotizaciones

Para solicitar información o cotizar un evento, visita:
https://eventdesign.com.co/cotizar-evento

## Sitio web

https://eventdesign.com.co
`;

export async function GET(request: Request) {
  const accept = request.headers.get("accept") || "";

  if (!accept.includes("text/markdown")) {
    return new Response("Not Acceptable", {
      status: 406,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        Vary: "Accept",
      },
    });
  }

  return new Response(markdownContent, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
      Vary: "Accept",
    },
  });
}
