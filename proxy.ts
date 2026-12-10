import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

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

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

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

  return NextResponse.next()
}

export const config = {
  matcher: ["/projetos/:slug*"],
}
