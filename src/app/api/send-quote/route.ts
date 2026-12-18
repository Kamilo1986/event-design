import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const PHP_ENDPOINT = "https://eventdesign.com.co/api/send-mail.php";

export async function POST(request: NextRequest) {
  try {
    const payload = await request.json();

    const upstreamResponse = await fetch(PHP_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
      cache: "no-store",
      signal: AbortSignal.timeout(20000),
    });

    const responseText = await upstreamResponse.text();

    let data: unknown;

    try {
      data = JSON.parse(responseText);
    } catch {
      console.error(
        "El endpoint PHP devolvió una respuesta que no es JSON:",
        responseText.slice(0, 500)
      );

      return NextResponse.json(
        {
          success: false,
          message: "El servidor de correo devolvió una respuesta no válida.",
        },
        { status: 502 }
      );
    }

    if (!upstreamResponse.ok) {
      return NextResponse.json(
        {
          success: false,
          message: "No fue posible procesar la solicitud. Intenta nuevamente.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(data, {
      status: upstreamResponse.status,
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("Error en /api/send-quote:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          error instanceof Error && error.name === "TimeoutError"
            ? "El servidor tardó demasiado en responder. Intenta nuevamente."
            : "Error de conexión con el servidor. Intenta nuevamente.",
      },
      { status: 502 }
    );
  }
}