import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const baseUrl = process.env.INFERENCE_API_URL?.trim().replace(/\/+$/, "");

  if (!baseUrl) {
    return NextResponse.json({
      configured: false,
      reachable: false,
      status: "unconfigured",
      message:
        "INFERENCE_API_URL is not configured in this environment. Start the local FastAPI inference service or set INFERENCE_API_URL to enable live predictions.",
    });
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);

    const response = await fetch(`${baseUrl}/health`, {
      method: "GET",
      cache: "no-store",
      signal: controller.signal,
    });
    clearTimeout(timeout);

    if (!response.ok) {
      return NextResponse.json(
        {
          configured: true,
          reachable: false,
          status: "error",
          message: `Inference service returned HTTP ${response.status}.`,
        },
        { status: 502 }
      );
    }

    const data = await response.json();
    return NextResponse.json({
      configured: true,
      reachable: true,
      ...data,
    });
  } catch {
    return NextResponse.json(
      {
        configured: true,
        reachable: false,
        status: "cold-start-or-offline",
        message:
          "Inference service did not respond within 15s (it may be waking from Render free-tier sleep or offline).",
      },
      { status: 503 }
    );
  }
}
