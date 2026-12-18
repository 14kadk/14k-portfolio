import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const MAX_PAYLOAD_BYTES = 32_768;

export async function POST(request: NextRequest) {
  const baseUrl = process.env.INFERENCE_API_URL?.trim().replace(/\/+$/, "");

  if (!baseUrl) {
    return NextResponse.json(
      {
        error: "inference_unconfigured",
        message:
          "Inference backend URL is not configured. Configure INFERENCE_API_URL to enable live predictions.",
      },
      { status: 503 }
    );
  }

  const rawBody = await request.text();
  if (new TextEncoder().encode(rawBody).byteLength > MAX_PAYLOAD_BYTES) {
    return NextResponse.json(
      { error: "payload_too_large", message: "Request body exceeds 32 KB limit." },
      { status: 413 }
    );
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawBody);
  } catch {
    return NextResponse.json(
      { error: "invalid_json", message: "Malformed JSON request payload." },
      { status: 400 }
    );
  }

  if (
    typeof parsed !== "object" ||
    parsed === null ||
    !("features" in parsed) ||
    typeof (parsed as { features: unknown }).features !== "object" ||
    (parsed as { features: unknown }).features === null
  ) {
    return NextResponse.json(
      {
        error: "invalid_schema",
        message: "Payload must include a 'features' object.",
      },
      { status: 422 }
    );
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 45000);

    const response = await fetch(`${baseUrl}/predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsed),
      signal: controller.signal,
    });
    clearTimeout(timeout);

    const responseBody = await response.json().catch(() => null);

    if (!response.ok) {
      return NextResponse.json(
        {
          error: "upstream_error",
          message:
            responseBody?.detail?.message ||
            responseBody?.detail ||
            `Inference API returned HTTP ${response.status}.`,
          detail: responseBody?.detail ?? null,
        },
        { status: response.status }
      );
    }

    return NextResponse.json(responseBody);
  } catch {
    return NextResponse.json(
      {
        error: "backend_unreachable",
        message:
          "Inference service timed out or is offline. If hosted on a free tier, it may take up to 30–45 seconds to wake up—please retry.",
      },
      { status: 504 }
    );
  }
}
