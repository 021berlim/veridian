import { NextResponse } from "next/server"

const DEFAULT_ZUSE_API_URL = "https://api.zuselabs.com.br"
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

/**
 * Proxy de imagens do Cloudflare R2 (via Zuse API) cacheado agressivamente na Vercel Edge CDN.
 * - Cada upload gera um fileId UUID imutável, então s-maxage=31536000 + immutable garante
 *   que a imagem seja buscada no R2 apenas 1 vez por POP da Vercel, evitando consumo repetido.
 */
export async function GET(
  request: Request,
  { params }: { params: Promise<{ fileId: string }> },
) {
  const { fileId } = await params
  if (!UUID_RE.test(fileId)) {
    return new NextResponse("Invalid media ID", { status: 400 })
  }

  const baseUrl = (process.env.NEXT_PUBLIC_ZUSE_API_URL || process.env.ZUSE_API_URL || DEFAULT_ZUSE_API_URL)
    .trim()
    .replace(/\/+$/, "")

  const rangeHeader = request.headers.get("range")

  try {
    const upstream = await fetch(`${baseUrl}/api/v1/public/website/media/${fileId}`, {
      cache: "no-store",
      headers: rangeHeader ? { Range: rangeHeader } : undefined,
    })

    if ((!upstream.ok && upstream.status !== 206) || !upstream.body) {
      return new NextResponse("Media not found", { status: upstream.status === 404 ? 404 : 502 })
    }

    const contentType = upstream.headers.get("content-type") || "application/octet-stream"
    const headers: Record<string, string> = {
      "Content-Type": contentType,
      // Cache no navegador do visitante (1 dia + 7 dias SWR)
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
      // Cache dedicado na Edge CDN da Vercel (1 ano imutável — zero chamadas repetidas ao R2)
      "Vercel-CDN-Cache-Control": "public, s-maxage=31536000, immutable",
      "CDN-Cache-Control": "public, s-maxage=31536000, immutable",
    }

    const contentLength = upstream.headers.get("content-length")
    if (contentLength) headers["Content-Length"] = contentLength

    const acceptRanges = upstream.headers.get("accept-ranges")
    if (acceptRanges) headers["Accept-Ranges"] = acceptRanges

    const contentRange = upstream.headers.get("content-range")
    if (contentRange) headers["Content-Range"] = contentRange

    return new NextResponse(upstream.body, {
      status: upstream.status === 206 ? 206 : 200,
      headers,
    })
  } catch {
    return new NextResponse("Upstream media unavailable", { status: 502 })
  }
}
