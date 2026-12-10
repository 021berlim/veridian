#!/usr/bin/env node
/**
 * Validador de SEO Técnico e GEO/AEO — Zuse Labs
 *
 * Uso:
 *   node scripts/validate-seo.mjs
 *   node scripts/validate-seo.mjs --url=http://localhost:3000
 */

import fs from "node:fs"
import path from "node:path"
import process from "node:process"

const ROOT = process.cwd()
const errors = []
const warnings = []
const passes = []

function pass(message) {
  passes.push(message)
  console.log(`  [OK] ${message}`)
}

function fail(message) {
  errors.push(message)
  console.error(`  [ERRO] ${message}`)
}

function warn(message) {
  warnings.push(message)
  console.warn(`  [AVISO] ${message}`)
}

function readText(relPath) {
  const fullPath = path.join(ROOT, relPath)
  if (!fs.existsSync(fullPath)) return null
  return fs.readFileSync(fullPath, "utf8")
}

function exists(relPath) {
  return fs.existsSync(path.join(ROOT, relPath))
}

function validateStaticFiles() {
  console.log("\n1) Validando estrutura de arquivos SEO / GEO...")

  // Rotas App Router obrigatórias
  const requiredFiles = [
    "app/sitemap.ts",
    "app/robots.ts",
    "public/llms.txt",
    "public/llms-full.txt",
    "lib/seo.ts",
    "app/layout.tsx",
    "app/contato/page.tsx",
    "app/projetos/[slug]/page.tsx",
    "components/sections/services-section.tsx",
  ]

  for (const file of requiredFiles) {
    if (exists(file)) {
      pass(`Arquivo presente: ${file}`)
    } else {
      fail(`Arquivo obrigatório ausente: ${file}`)
    }
  }

  // Arquivos estáticos que NÃO devem existir em public/
  for (const forbidden of ["public/sitemap.xml", "public/robots.txt"]) {
    if (!exists(forbidden)) {
      pass(`Arquivo estático removido (não sobrescreve App Router): ${forbidden}`)
    } else {
      fail(`Arquivo estático conflitante ainda existe: ${forbidden}`)
    }
  }

  // lib/seo.ts
  const seoContent = readText("lib/seo.ts") || ""
  if (seoContent.includes('"@graph"')) {
    pass("lib/seo.ts utiliza estrutura unificada @graph")
  } else {
    fail("lib/seo.ts não contém @graph")
  }

  if (!seoContent.includes("SearchAction")) {
    pass("lib/seo.ts não contém SearchAction inexistente")
  } else {
    fail("lib/seo.ts ainda contém SearchAction inexistente")
  }

  for (const token of [
    "getPageMetadata",
    "getProjectMetadata",
    "getHomeStructuredData",
    "ProfessionalService",
    "BreadcrumbList",
    "ContactPage",
    "CreativeWork",
    "/og/zuse-labs-home.png",
    "/og/zuse-labs-contato.png",
  ]) {
    if (seoContent.includes(token)) {
      pass(`lib/seo.ts contém ${token}`)
    } else {
      fail(`lib/seo.ts não contém ${token}`)
    }
  }

  // app/layout.tsx
  const layoutContent = readText("app/layout.tsx") || ""
  if (/export\s+const\s+viewport\b/.test(layoutContent) && layoutContent.includes("#2b2d31")) {
    pass("app/layout.tsx exporta viewport com themeColor #2b2d31")
  } else {
    fail("app/layout.tsx não exporta viewport com themeColor #2b2d31")
  }

  if (layoutContent.includes('lang="pt-BR"')) {
    pass('app/layout.tsx mantém lang="pt-BR"')
  } else {
    fail('app/layout.tsx não define lang="pt-BR"')
  }

  // app/robots.ts
  const robotsContent = readText("app/robots.ts") || ""
  const expectedBots = [
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "ClaudeBot",
    "Claude-User",
    "anthropic-ai",
    "PerplexityBot",
    "Google-Extended",
    "Applebot-Extended",
    "Bingbot",
    "Googlebot",
  ]
  const missingBots = expectedBots.filter((bot) => !robotsContent.includes(bot))
  if (missingBots.length === 0) {
    pass("app/robots.ts permite todos os crawlers de busca e IA esperados")
  } else {
    fail(`app/robots.ts está sem os bots: ${missingBots.join(", ")}`)
  }
  if (robotsContent.includes("/api/") && robotsContent.includes("/dev/")) {
    pass("app/robots.ts bloqueia rotas privadas (/api/ e /dev/)")
  } else {
    fail("app/robots.ts não bloqueia /api/ e /dev/")
  }

  // public/llms.txt e public/llms-full.txt
  const projectsContent = readText("data/projects.ts") || ""
  const validProjectSlugs = new Set(
    [...projectsContent.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]),
  )

  for (const llmsFile of ["public/llms.txt", "public/llms-full.txt"]) {
    const content = readText(llmsFile) || ""
    if (content.trim().length > 200) {
      pass(`${llmsFile} preenchido (${content.length} caracteres)`)
    } else {
      fail(`${llmsFile} está vazio ou muito curto`)
    }
    if (content.includes("company/zuse-labs")) {
      fail(`${llmsFile} contém URL incorreta do LinkedIn (company/zuse-labs)`)
    }
    if (content.includes("#capacidades")) {
      fail(`${llmsFile} referencia âncora inexistente (#capacidades)`)
    }
    if (/rio de janeiro/i.test(content)) {
      fail(`${llmsFile} ainda menciona "Rio de Janeiro"`)
    } else {
      pass(`${llmsFile} não menciona Rio de Janeiro`)
    }

    const referencedSlugs = [
      ...content.matchAll(/\/projetos\/([a-z0-9-]+)/gi),
    ].map((m) => m[1])
    const invalidSlugs = referencedSlugs.filter((slug) => !validProjectSlugs.has(slug))
    if (invalidSlugs.length === 0 && referencedSlugs.length > 0) {
      pass(`${llmsFile} referencia apenas projetos reais (${referencedSlugs.length} link(s))`)
    } else {
      fail(`${llmsFile} referencia projeto(s) inexistente(s): ${invalidSlugs.join(", ")}`)
    }

    if (
      content.includes("atendimento.zuse@gmail.com") &&
      content.includes("instagram.com/getzuse") &&
      content.includes("linkedin.com/company/zuselabs")
    ) {
      pass(`${llmsFile} contém contatos e perfis oficiais corretos`)
    } else {
      fail(`${llmsFile} não contém todos os contatos/perfis oficiais`)
    }
  }

  // components/sections/services-section.tsx
  const servicesContent = readText("components/sections/services-section.tsx") || ""
  if (!/["']use client["']/.test(servicesContent)) {
    pass('services-section.tsx é Server Component (sem "use client")')
  } else {
    fail('services-section.tsx ainda possui "use client"')
  }
  if (servicesContent.includes("servico-${area}")) {
    pass("services-section.tsx define id estável servico-${area}")
  } else {
    fail("services-section.tsx não define id servico-${area}")
  }

  // components/layout/navbar.tsx
  const navbarContent = readText("components/layout/navbar.tsx") || ""
  if (/<nav[\s\S]*?aria-label=/.test(navbarContent)) {
    pass("navbar.tsx possui aria-label em <nav>")
  } else {
    fail("navbar.tsx não possui aria-label em <nav>")
  }
}

function extractMatches(html, regex) {
  const results = []
  let match
  while ((match = regex.exec(html)) !== null) {
    results.push(match)
  }
  return results
}

async function validateLiveUrl(rawBaseUrl) {
  const baseUrl = rawBaseUrl.replace(/\/+$/, "")
  console.log(`\n2) Validando URL em execução: ${baseUrl}...`)

  // Endpoints auxiliares
  for (const endpoint of ["/sitemap.xml", "/robots.txt", "/llms.txt", "/llms-full.txt"]) {
    try {
      const res = await fetch(`${baseUrl}${endpoint}`)
      const text = await res.text()
      if (res.ok && text.trim().length > 0) {
        pass(`GET ${endpoint} -> ${res.status} (${text.length} bytes)`)
      } else {
        fail(`GET ${endpoint} falhou -> status ${res.status}`)
      }
    } catch (err) {
      fail(`Erro ao buscar ${endpoint}: ${err.message}`)
    }
  }

  const routes = ["/", "/contato", "/projetos/fernanda-talavera"]
  const internalLinksToCheck = new Set()

  for (const route of routes) {
    const url = `${baseUrl}${route}`
    try {
      const res = await fetch(url)
      if (!res.ok) {
        fail(`GET ${route} retornou status ${res.status}`)
        continue
      }
      const html = await res.text()
      pass(`GET ${route} -> 200 OK`)

      // 1 H1 por página
      const h1Matches = extractMatches(html, /<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)
      if (h1Matches.length === 1) {
        pass(`${route}: exatamente 1 <h1> encontrado`)
      } else {
        fail(`${route}: esperado 1 <h1>, encontrados ${h1Matches.length}`)
      }

      // Canonical válido
      const canonicalMatch =
        html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["'][^>]*>/i) ||
        html.match(/<link[^>]+href=["']([^"']+)["'][^>]+rel=["']canonical["'][^>]*>/i)
      if (canonicalMatch && /^https?:\/\//i.test(canonicalMatch[1])) {
        const canonicalHref = canonicalMatch[1]
        if (route === "/" || canonicalHref.endsWith(route)) {
          pass(`${route}: canonical válido (${canonicalHref})`)
        } else {
          fail(`${route}: canonical aponta para rota incorreta (${canonicalHref})`)
        }
      } else {
        fail(`${route}: <link rel="canonical"> ausente ou inválido`)
      }

      // Meta description
      const descMatch =
        html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["'][^>]*>/i) ||
        html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+name=["']description["'][^>]*>/i)
      if (descMatch && descMatch[1].trim().length >= 30) {
        pass(`${route}: meta description presente (${descMatch[1].trim().length} chars)`)
      } else {
        fail(`${route}: meta description ausente ou muito curta`)
      }

      // JSON-LD parseável com @graph
      const jsonLdMatches = extractMatches(
        html,
        /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
      )
      if (jsonLdMatches.length === 0) {
        fail(`${route}: nenhum <script type="application/ld+json"> encontrado`)
      } else {
        let validGraphFound = false
        for (const [, rawJson] of jsonLdMatches) {
          try {
            const parsed = JSON.parse(rawJson.trim())
            if (Array.isArray(parsed["@graph"]) && parsed["@graph"].length > 0) {
              validGraphFound = true
            }
          } catch (parseErr) {
            fail(`${route}: JSON-LD inválido (${parseErr.message})`)
          }
        }
        if (validGraphFound) {
          pass(`${route}: JSON-LD parseável com @graph (${jsonLdMatches.length} bloco(s))`)
        } else {
          fail(`${route}: JSON-LD não contém @graph válido`)
        }
      }

      // Coletar links internos para checar 404
      const hrefMatches = extractMatches(html, /<a\b[^>]+href=["'](\/[^"'#?]*)[^"']*["']/gi)
      for (const [, hrefPath] of hrefMatches) {
        if (hrefPath && !hrefPath.startsWith("//")) {
          internalLinksToCheck.add(hrefPath)
        }
      }
    } catch (err) {
      fail(`Erro ao validar ${route}: ${err.message}`)
    }
  }

  // Verificar links internos coletados (sem 404)
  if (internalLinksToCheck.size > 0) {
    console.log(`\n3) Verificando ${internalLinksToCheck.size} link(s) interno(s) sem 404...`)
    for (const linkPath of internalLinksToCheck) {
      try {
        const res = await fetch(`${baseUrl}${linkPath}`, { method: "GET" })
        if (res.status >= 400) {
          fail(`Link interno quebrado: ${linkPath} -> HTTP ${res.status}`)
        } else {
          pass(`Link interno OK: ${linkPath} -> HTTP ${res.status}`)
        }
      } catch (err) {
        fail(`Erro ao verificar link interno ${linkPath}: ${err.message}`)
      }
    }
  } else {
    warn("Nenhum link interno coletado nas páginas testadas.")
  }
}

async function main() {
  const urlArg = process.argv.find((arg) => arg.startsWith("--url="))
  const targetUrl = urlArg ? urlArg.slice("--url=".length).trim() : ""

  console.log("=== Validação SEO Técnico & GEO/AEO — Zuse Labs ===")
  validateStaticFiles()

  if (targetUrl) {
    await validateLiveUrl(targetUrl)
  } else {
    console.log("\nDica: passe --url=http://localhost:3000 para validar também o HTML renderizado.")
  }

  console.log("\n=== Resumo ===")
  console.log(`Passaram: ${passes.length} | Avisos: ${warnings.length} | Erros: ${errors.length}`)

  if (errors.length > 0) {
    process.exit(1)
  }
}

main()
