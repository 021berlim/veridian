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
const CANONICAL_ORIGIN = "https://www.zuselabs.com.br"
const SERVICE_SLUGS = [
  "desenvolvimento-de-software-sob-medida",
  "sistemas-sob-medida",
  "sites-corporativos",
  "consultoria-de-ti",
  "suporte-e-manutencao-de-ti",
  "ciberseguranca",
  "inteligencia-artificial-sob-medida",
]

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

  const requiredFiles = [
    "app/sitemap.ts",
    "app/robots.ts",
    "public/llms.txt",
    "public/llms-full.txt",
    "public/site.webmanifest",
    "lib/seo.ts",
    "data/services.ts",
    "app/layout.tsx",
    "app/contato/page.tsx",
    "app/servicos/[slug]/page.tsx",
    "app/projetos/[slug]/page.tsx",
    "components/sections/services-section.tsx",
    "proxy.ts",
  ]

  for (const file of requiredFiles) {
    if (exists(file)) {
      pass(`Arquivo presente: ${file}`)
    } else {
      fail(`Arquivo obrigatório ausente: ${file}`)
    }
  }

  for (const forbidden of ["public/sitemap.xml", "public/robots.txt"]) {
    if (!exists(forbidden)) {
      pass(`Arquivo estático removido (não sobrescreve App Router): ${forbidden}`)
    } else {
      fail(`Arquivo estático conflitante ainda existe: ${forbidden}`)
    }
  }

  const siteContent = readText("data/site.ts") || ""
  if (siteContent.includes(`url: "${CANONICAL_ORIGIN}"`)) {
    pass(`data/site.ts define domínio canônico ${CANONICAL_ORIGIN}`)
  } else {
    fail(`data/site.ts não define ${CANONICAL_ORIGIN}`)
  }
  if (siteContent.includes("contato@zuselabs.com.br") && siteContent.includes("69.776.145/0001-85")) {
    pass("data/site.ts contém e-mail oficial e CNPJ")
  } else {
    fail("data/site.ts sem e-mail oficial ou CNPJ")
  }

  const seoContent = readText("lib/seo.ts") || ""
  for (const token of [
    '"@graph"',
    "getPageMetadata",
    "getServiceMetadata",
    "getProjectMetadata",
    "getHomeStructuredData",
    "getServiceStructuredData",
    "ProfessionalService",
    "BreadcrumbList",
    "ContactPage",
    "CreativeWork",
    'alternateName: ["Zuse", "zuselabs.com.br"]',
    "taxID",
    "PostalAddress",
  ]) {
    if (seoContent.includes(token)) {
      pass(`lib/seo.ts contém ${token}`)
    } else {
      fail(`lib/seo.ts não contém ${token}`)
    }
  }

  if (!seoContent.includes("aggregateRating")) {
    pass("lib/seo.ts não inventa aggregateRating")
  } else {
    fail("lib/seo.ts contém aggregateRating sem avaliações verificáveis")
  }

  const manifestRaw = readText("public/site.webmanifest") || "{}"
  try {
    const manifest = JSON.parse(manifestRaw)
    if (manifest.name === "Zuse Labs" && manifest.short_name === "Zuse Labs") {
      pass("site.webmanifest alinha name e short_name como Zuse Labs")
    } else {
      fail(`site.webmanifest divergente: name=${manifest.name}, short_name=${manifest.short_name}`)
    }
  } catch (err) {
    fail(`site.webmanifest inválido: ${err.message}`)
  }

  for (const llmsFile of ["public/llms.txt", "public/llms-full.txt"]) {
    const content = readText(llmsFile) || ""
    if (
      content.includes(CANONICAL_ORIGIN) &&
      content.includes("contato@zuselabs.com.br") &&
      content.includes("Rio de Janeiro, RJ") &&
      content.includes("69.776.145/0001-85") &&
      content.includes("instagram.com/getzuse") &&
      content.includes("linkedin.com/company/zuselabs") &&
      !content.includes("zuselabs.vercel.app") &&
      !content.includes("atendimento.zuse@gmail.com")
    ) {
      pass(`${llmsFile} consistente com domínio oficial, contatos, Rio de Janeiro e CNPJ`)
    } else {
      fail(`${llmsFile} possui divergências de domínio, contato ou entidade`)
    }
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

  // Robots e Sitemap
  const robotsRes = await fetch(`${baseUrl}/robots.txt`)
  const robotsTxt = await robotsRes.text()
  if (
    robotsRes.ok &&
    robotsTxt.includes(`Sitemap: ${CANONICAL_ORIGIN}/sitemap.xml`) &&
    !robotsTxt.includes("zuselabs.vercel.app")
  ) {
    pass("GET /robots.txt -> 200 OK com Sitemap oficial e sem vercel.app")
  } else {
    fail(`GET /robots.txt inválido: status=${robotsRes.status}`)
  }

  const sitemapRes = await fetch(`${baseUrl}/sitemap.xml`)
  const sitemapXml = await sitemapRes.text()
  const allServicesInSitemap = SERVICE_SLUGS.every((slug) =>
    sitemapXml.includes(`${CANONICAL_ORIGIN}/servicos/${slug}`),
  )
  if (
    sitemapRes.ok &&
    sitemapXml.includes(`${CANONICAL_ORIGIN}/`) &&
    allServicesInSitemap &&
    !sitemapXml.includes("zuselabs.vercel.app") &&
    !sitemapXml.includes("https://zuselabs.com.br")
  ) {
    pass("GET /sitemap.xml -> 200 OK com todas as URLs em www.zuselabs.com.br (incl. 7 serviços)")
  } else {
    fail("GET /sitemap.xml falhou na validação de domínio oficial ou URLs de serviço")
  }

  // Testar redirecionamentos de host e 410 via proxy.ts
  for (const host of ["zuselabs.com.br", "zuselabs.vercel.app"]) {
    const redirRes = await fetch(`${baseUrl}/contato?area=ia`, {
      redirect: "manual",
      headers: { "x-forwarded-host": host, "x-forwarded-proto": "https" },
    })
    const location = redirRes.headers.get("location")
    if (
      (redirRes.status === 301 || redirRes.status === 308) &&
      location === `${CANONICAL_ORIGIN}/contato?area=ia`
    ) {
      pass(`Redirect ${host} -> ${redirRes.status} ${location}`)
    } else {
      fail(`Redirect ${host} falhou: status=${redirRes.status}, location=${location}`)
    }
  }

  const previewRes = await fetch(`${baseUrl}/`, {
    redirect: "manual",
    headers: { "x-forwarded-host": "zuse-labs-git-preview.vercel.app", "x-forwarded-proto": "https" },
  })
  const previewRobots = previewRes.headers.get("x-robots-tag") || ""
  if (previewRobots.includes("noindex")) {
    pass(`Preview *.vercel.app recebe X-Robots-Tag: ${previewRobots}`)
  } else {
    fail(`Preview *.vercel.app sem X-Robots-Tag noindex (recebido: "${previewRobots}")`)
  }

  const goneRes = await fetch(`${baseUrl}/projetos/agroflow-erp`)
  if (goneRes.status === 410) {
    pass("Slug removido /projetos/agroflow-erp retorna HTTP 410 Gone")
  } else {
    fail(`Slug removido retornou HTTP ${goneRes.status} em vez de 410`)
  }

  const routes = [
    "/",
    "/contato",
    "/privacidade",
    "/termos",
    "/projetos/fernanda-talavera",
    ...SERVICE_SLUGS.map((slug) => `/servicos/${slug}`),
  ]

  for (const route of routes) {
    const res = await fetch(`${baseUrl}${route}`)
    if (!res.ok) {
      fail(`GET ${route} retornou status ${res.status}`)
      continue
    }
    const html = await res.text()
    pass(`GET ${route} -> 200 OK`)

    if (/<iframe\b/i.test(html)) {
      fail(`${route}: contém <iframe> proibido`)
    }

    if (/zuselabs\.vercel\.app/i.test(html)) {
      fail(`${route}: contém referência pública a zuselabs.vercel.app`)
    }

    const h1Matches = extractMatches(html, /<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)
    if (h1Matches.length === 1) {
      pass(`${route}: exatamente 1 <h1>`)
    } else {
      fail(`${route}: esperado 1 <h1>, encontrados ${h1Matches.length}`)
    }

    const canonicalMatch =
      html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["'][^>]*>/i) ||
      html.match(/<link[^>]+href=["']([^"']+)["'][^>]+rel=["']canonical["'][^>]*>/i)
    const validCanonicals =
      route === "/" ? [CANONICAL_ORIGIN, `${CANONICAL_ORIGIN}/`] : [`${CANONICAL_ORIGIN}${route}`]
    if (canonicalMatch && validCanonicals.includes(canonicalMatch[1])) {
      pass(`${route}: canonical exato (${canonicalMatch[1]})`)
    } else {
      fail(`${route}: canonical esperado "${validCanonicals[0]}", encontrado "${canonicalMatch?.[1]}"`)
    }

    const jsonLdMatches = extractMatches(
      html,
      /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
    )
    let foundGraph = false
    let foundWebSite = false
    for (const [, rawJson] of jsonLdMatches) {
      const parsed = JSON.parse(rawJson.trim())
      if (Array.isArray(parsed["@graph"]) && parsed["@graph"].length > 0) {
        foundGraph = true
        if (route === "/") {
          const website = parsed["@graph"].find((n) => n["@type"] === "WebSite")
          if (
            website &&
            website.name === "Zuse Labs" &&
            Array.isArray(website.alternateName) &&
            website.alternateName[0] === "Zuse" &&
            website.alternateName[1] === "zuselabs.com.br" &&
            website.url === `${CANONICAL_ORIGIN}/` &&
            website.inLanguage === "pt-BR"
          ) {
            foundWebSite = true
          }
        }
      }
    }
    if (foundGraph) {
      pass(`${route}: JSON-LD válido com @graph`)
    } else {
      fail(`${route}: JSON-LD inválido ou sem @graph`)
    }
    if (route === "/") {
      if (foundWebSite) {
        pass("/: WebSite JSON-LD validado (name=Zuse Labs, alternateName=[Zuse, zuselabs.com.br])")
      } else {
        fail("/: WebSite JSON-LD ausente ou divergente")
      }
    }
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
