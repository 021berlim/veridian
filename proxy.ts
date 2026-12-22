import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

const CANONICAL_HOST = "www.zuselabs.com.br"
const CANONICAL_ORIGIN = `https://${CANONICAL_HOST}`

const REDIRECT_HOSTS = new Set([
  "zuselabs.com.br",
  "zuselabs.vercel.app",
])

/**
 * Slugs de projetos de demonstração / rascunhos removidos do portfólio real.
 * Retornar HTTP 410 Gone instrui o Googlebot a desindexar essas URLs rapidamente.
 */
const REMOVED_PROJECT_SLUGS = new Set([
  "aegis-vault-iam",
  "agroflow-erp",
  "atlas-gov-compras",
  "aura-copilot-juridico",
  "bastion-pentest-hub",
  "echo-voice-agent",
  "fila-cadunico",
  "helios-service-desk",
  "lumen-fintech-core",
  "medcore-prontuario",
  "nexus-telemetry",
  "pulse-noc-monitor",
  "sentinel-soc",
  "synth-vision-qa",
  "veritas-aml",
  "vortex-fleet",
])

function normalizeHost(rawHost: string | null): string {
  if (!rawHost) return ""
  return rawHost.split(",")[0].trim().toLowerCase().replace(/:\d+$/, "")
}

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl
  const host = normalizeHost(
    request.headers.get("x-forwarded-host") || request.headers.get("host"),
  )
  const proto = (request.headers.get("x-forwarded-proto") || "")
    .split(",")[0]
    .trim()
    .toLowerCase()

  const isLocal =
    host === "localhost" ||
    host === "127.0.0.1" ||
    host === "::1" ||
    host.endsWith(".local")

  // 1. Redirecionamento permanente (308) de apex (sem www), zuselabs.vercel.app ou HTTP no domínio oficial
  if (
    !isLocal &&
    (REDIRECT_HOSTS.has(host) || (host === CANONICAL_HOST && proto === "http"))
  ) {
    const destination = new URL(`${pathname}${search}`, CANONICAL_ORIGIN)
    return NextResponse.redirect(destination, 308)
  }

  // 2. HTTP 410 Gone para slugs de projetos de demonstração removidos
  if (pathname.startsWith("/projetos/")) {
    const slug = pathname.slice("/projetos/".length).replace(/\/+$/, "")

    if (REMOVED_PROJECT_SLUGS.has(slug)) {
      return new NextResponse("Este projeto não existe mais.", {
        status: 410,
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "X-Robots-Tag": "noindex, nofollow",
          "Cache-Control": "public, max-age=86400",
        },
      })
    }
  }

  const response = NextResponse.next()

  // 3. Qualquer preview público *.vercel.app recebe noindex para nunca competir com o domínio oficial
  if (!isLocal && host.endsWith(".vercel.app")) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow")
  }

  return response
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|gif|webp|avif|svg|ico|mp4|webm|woff|woff2|ttf|otf|css|js|map)$).*)",
  ],
}
