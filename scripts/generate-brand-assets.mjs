import fs from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { chromium } from "playwright"
import sharp from "sharp"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, "..")
const PUBLIC = path.join(ROOT, "public")
const APP = path.join(ROOT, "app")
const OG_DIR = path.join(PUBLIC, "og")
const PREVIEWS_DIR = path.join(PUBLIC, "previews")
const LOGOS_DIR = path.join(PUBLIC, "LOGOS-ZUSELABS")

const MONOGRAM_PATH = path.join(LOGOS_DIR, "zuse-monograma-negativo.svg")
const LOGOTYPE_PATH = path.join(LOGOS_DIR, "zuse-logotipo-negativo.svg")

const SITE_URL = process.env.BRAND_CAPTURE_URL || "http://localhost:3000"
const BG_RGB = { r: 11, g: 11, b: 13, alpha: 1 } // #0b0b0d

const FONT_LINK =
  '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet">'

async function ensureDirs() {
  await fs.mkdir(OG_DIR, { recursive: true })
  await fs.mkdir(PREVIEWS_DIR, { recursive: true })
}

async function svgToDataUri(filePath) {
  const raw = await fs.readFile(filePath, "utf-8")
  return `data:image/svg+xml;base64,${Buffer.from(raw, "utf-8").toString("base64")}`
}

async function generateIcons() {
  console.log("1/4 Gerando favicons e ícones a partir de zuse-monograma-negativo.svg...")
  const monoBuffer = await fs.readFile(MONOGRAM_PATH)

  const iconSpecs = [
    { out: path.join(PUBLIC, "favicon-32x32.png"), size: 32, paddingRatio: 0.1 },
    { out: path.join(PUBLIC, "apple-touch-icon.png"), size: 180, paddingRatio: 0.16 },
    { out: path.join(APP, "apple-icon.png"), size: 180, paddingRatio: 0.16 },
    { out: path.join(PUBLIC, "icon-192.png"), size: 192, paddingRatio: 0.14 },
    { out: path.join(PUBLIC, "icon-512.png"), size: 512, paddingRatio: 0.14 },
    { out: path.join(PUBLIC, "icon-512-maskable.png"), size: 512, paddingRatio: 0.22 },
  ]

  for (const spec of iconSpecs) {
    const padding = Math.round(spec.size * spec.paddingRatio)
    const innerSize = spec.size - padding * 2

    const monogramPng = await sharp(monoBuffer, { density: 400 })
      .resize(innerSize, innerSize, {
        fit: "contain",
        background: { r: 0, g: 0, b: 0, alpha: 0 },
      })
      .png()
      .toBuffer()

    await sharp({
      create: {
        width: spec.size,
        height: spec.size,
        channels: 4,
        background: BG_RGB,
      },
    })
      .composite([{ input: monogramPng, gravity: "center" }])
      .png({ compressionLevel: 9 })
      .toFile(spec.out)

    console.log(`  ✓ ${path.relative(ROOT, spec.out)} (${spec.size}x${spec.size})`)
  }
}

async function captureRealSiteScreens(browser) {
  console.log(`2/4 Capturando telas reais do site em ${SITE_URL}...`)

  // Desktop 1440x900
  const desktopCtx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
    reducedMotion: "reduce",
    colorScheme: "dark",
  })
  const desktopPage = await desktopCtx.newPage()
  await desktopPage.goto(SITE_URL, { waitUntil: "networkidle" })
  await desktopPage.addStyleTag({ content: "nextjs-portal { display: none !important; }" })
  await desktopPage.evaluate(async () => {
    await document.fonts.ready
  })
  await desktopPage.waitForTimeout(1000)

  const desktopHeroBuf = await desktopPage.screenshot({
    type: "png",
    clip: { x: 0, y: 0, width: 1440, height: 900 },
  })
  console.log("  ✓ Captura Desktop Hero (1440x900 @2x)")

  // Scroll até Serviços para captura secundária de referência
  await desktopPage.evaluate(() => {
    const el = document.querySelector("#servicos")
    if (el) el.scrollIntoView({ behavior: "instant", block: "start" })
  })
  await desktopPage.waitForTimeout(700)
  const desktopServicesBuf = await desktopPage.screenshot({
    type: "png",
    clip: { x: 0, y: 0, width: 1440, height: 900 },
  })
  console.log("  ✓ Captura Desktop Serviços (1440x900 @2x)")
  await desktopCtx.close()

  // Mobile 390x844
  const mobileCtx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    reducedMotion: "reduce",
    colorScheme: "dark",
    isMobile: true,
    hasTouch: true,
  })
  const mobilePage = await mobileCtx.newPage()
  await mobilePage.goto(SITE_URL, { waitUntil: "networkidle" })
  await mobilePage.addStyleTag({ content: "nextjs-portal { display: none !important; }" })
  await mobilePage.evaluate(async () => {
    await document.fonts.ready
  })
  await mobilePage.waitForTimeout(1000)

  const mobileHeroBuf = await mobilePage.screenshot({
    type: "png",
    clip: { x: 0, y: 0, width: 390, height: 844 },
  })
  console.log("  ✓ Captura Mobile Hero (390x844 @2x)")
  await mobileCtx.close()

  return {
    desktopHero: `data:image/png;base64,${desktopHeroBuf.toString("base64")}`,
    desktopServices: `data:image/png;base64,${desktopServicesBuf.toString("base64")}`,
    mobileHero: `data:image/png;base64,${mobileHeroBuf.toString("base64")}`,
  }
}

function baseStyles() {
  return `
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      width: 100%;
      height: 100%;
      background: #0b0b0d;
      color: #ffffff;
      font-family: "Space Grotesk", -apple-system, BlinkMacSystemFont, sans-serif;
      -webkit-font-smoothing: antialiased;
      overflow: hidden;
    }
    .canvas {
      position: relative;
      width: 100%;
      height: 100%;
      background: #0b0b0d;
      overflow: hidden;
    }
    .grid-lines {
      position: absolute;
      inset: 0;
      background-image:
        linear-gradient(to right, rgba(43, 45, 49, 0.22) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(43, 45, 49, 0.22) 1px, transparent 1px);
      background-size: 96px 96px;
      mask-image: radial-gradient(ellipse 80% 75% at 50% 45%, rgba(0,0,0,0.45) 0%, transparent 100%);
      pointer-events: none;
    }
    .halo {
      position: absolute;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(199, 44, 59, 0.16) 0%, rgba(199, 44, 59, 0.04) 45%, transparent 72%);
      pointer-events: none;
    }
    .accent { color: #c72c3b; }
    .muted { color: #8a8f98; }
    .mono {
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      letter-spacing: 0.14em;
      text-transform: uppercase;
    }
    .logo-wrap {
      display: inline-flex;
      align-items: center;
      overflow: hidden;
    }
    .logo-img {
      display: block;
      object-fit: contain;
    }
  `
}

function buildOgHtml({ width, height, headlineHtml, subtitle, footerRight, logotypeUri, variant }) {
  // Linha diagonal 45° estilo @getzuse
  const diagonalSvg =
    variant === "contato"
      ? `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" style="position:absolute;inset:0;pointer-events:none;">
          <path d="M 760 0 L 940 180 L 1200 180" stroke="#c72c3b" stroke-width="1.75" stroke-opacity="0.88"/>
          <path d="M 810 0 L 962 152 L 1200 152" stroke="#2b2d31" stroke-width="1"/>
          <path d="M 0 510 L 64 510 L 116 562 L 116 630" stroke="#c72c3b" stroke-width="1.5" stroke-opacity="0.55"/>
          <line x1="940" y1="180" x2="940" y2="630" stroke="#2b2d31" stroke-width="1" stroke-opacity="0.55"/>
        </svg>`
      : variant === "projetos"
        ? `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" style="position:absolute;inset:0;pointer-events:none;">
            <path d="M 820 0 L 1010 190 L 1200 190" stroke="#c72c3b" stroke-width="1.75" stroke-opacity="0.88"/>
            <path d="M 1040 630 L 1040 460 L 1140 360 L 1200 360" stroke="#c72c3b" stroke-width="1.5" stroke-opacity="0.65"/>
            <line x1="820" y1="0" x2="1200" y2="380" stroke="#2b2d31" stroke-width="1" stroke-opacity="0.5"/>
          </svg>`
        : `<svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none" style="position:absolute;inset:0;pointer-events:none;">
            <path d="M 790 0 L 970 180 L 1200 180" stroke="#c72c3b" stroke-width="1.75" stroke-opacity="0.9"/>
            <path d="M 850 0 L 998 148 L 1200 148" stroke="#2b2d31" stroke-width="1"/>
            <path d="M 960 630 L 1080 510 L 1200 510" stroke="#c72c3b" stroke-width="1.5" stroke-opacity="0.6"/>
          </svg>`

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  ${FONT_LINK}
  <style>
    ${baseStyles()}
    .og-content {
      position: relative;
      z-index: 2;
      width: 100%;
      height: 100%;
      padding: 60px 80px 54px 80px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .og-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .og-logo {
      height: 82px;
      margin-left: -10px;
    }
    .og-middle {
      display: flex;
      align-items: stretch;
      gap: 28px;
      max-width: 960px;
      margin-top: 10px;
    }
    .red-bar {
      width: 4px;
      flex-shrink: 0;
      background: #c72c3b;
      margin: 6px 0;
    }
    .headline {
      font-size: 68px;
      font-weight: 700;
      line-height: 1.03;
      letter-spacing: -0.03em;
      text-transform: uppercase;
      color: #ffffff;
    }
    .subtitle {
      margin-top: 22px;
      font-size: 24px;
      font-weight: 400;
      line-height: 1.42;
      color: #b4b8c2;
      max-width: 780px;
    }
    .og-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-top: 24px;
      border-top: 1px solid #2b2d31;
      font-size: 16px;
      color: #8a8f98;
    }
    .og-domain {
      color: #f1f1f1;
      font-weight: 500;
      letter-spacing: 0.02em;
    }
  </style>
</head>
<body>
  <div class="canvas">
    <div class="grid-lines"></div>
    <div class="halo" style="width: 720px; height: 720px; right: -220px; top: -180px;"></div>
    <div class="halo" style="width: 520px; height: 520px; left: -200px; bottom: -220px; opacity: 0.55;"></div>
    ${diagonalSvg}
    <div class="og-content">
      <div class="og-top">
        <div class="logo-wrap">
          <img class="logo-img og-logo" src="${logotypeUri}" alt="Zuse Labs" />
        </div>
      </div>

      <div class="og-middle">
        <div class="red-bar"></div>
        <div>
          <h1 class="headline">${headlineHtml}</h1>
          <p class="subtitle">${subtitle}</p>
        </div>
      </div>

      <div class="og-footer">
        <span class="og-domain">zuselabs.com.br</span>
        <span class="mono" style="font-size: 13px; color: #8a8f98;">${footerRight}</span>
      </div>
    </div>
  </div>
</body>
</html>`
}

function laptopMockupHtml({ screenUri, widthPx = 1120 }) {
  const heightPx = Math.round(widthPx * (900 / 1440))
  return `
    <div class="laptop-shell" style="width:${widthPx}px;">
      <div class="laptop-lid">
        <div class="laptop-camera"></div>
        <div class="laptop-screen" style="width:${widthPx - 28}px; height:${heightPx - 18}px;">
          <img src="${screenUri}" alt="Zuse Labs Desktop" />
        </div>
      </div>
      <div class="laptop-base">
        <div class="laptop-notch"></div>
      </div>
    </div>
  `
}

function phoneMockupHtml({ screenUri, widthPx = 330 }) {
  const heightPx = Math.round(widthPx * (844 / 390))
  return `
    <div class="phone-shell" style="width:${widthPx}px; height:${heightPx}px;">
      <div class="phone-island"></div>
      <div class="phone-screen">
        <img src="${screenUri}" alt="Zuse Labs Mobile" />
      </div>
    </div>
  `
}

function deviceCss() {
  return `
    .laptop-shell {
      display: flex;
      flex-direction: column;
      align-items: center;
      filter: drop-shadow(0 38px 65px rgba(0, 0, 0, 0.85));
    }
    .laptop-lid {
      position: relative;
      padding: 14px 14px 16px 14px;
      background: linear-gradient(160deg, #1b1c20 0%, #111215 100%);
      border: 1.5px solid #2b2d31;
      border-radius: 20px 20px 6px 6px;
      box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08);
    }
    .laptop-camera {
      position: absolute;
      top: 5px;
      left: 50%;
      transform: translateX(-50%);
      width: 5px;
      height: 5px;
      border-radius: 50%;
      background: #2b2d31;
    }
    .laptop-screen {
      overflow: hidden;
      border-radius: 8px;
      background: #0b0b0d;
      border: 1px solid rgba(255, 255, 255, 0.06);
    }
    .laptop-screen img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: top center;
      display: block;
    }
    .laptop-base {
      position: relative;
      width: 109%;
      height: 18px;
      background: linear-gradient(180deg, #2b2d31 0%, #17181c 65%, #0f1013 100%);
      border-radius: 2px 2px 14px 14px;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
    }
    .laptop-notch {
      position: absolute;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 14%;
      height: 5px;
      background: #0b0b0d;
      border-radius: 0 0 6px 6px;
    }

    .phone-shell {
      position: relative;
      padding: 11px;
      background: linear-gradient(155deg, #22242a 0%, #121316 55%, #0e0f12 100%);
      border: 1.5px solid #2b2d31;
      border-radius: 44px;
      box-shadow:
        0 34px 70px rgba(0, 0, 0, 0.88),
        inset 0 1px 1px rgba(255, 255, 255, 0.12);
    }
    .phone-island {
      position: absolute;
      top: 20px;
      left: 50%;
      transform: translateX(-50%);
      width: 82px;
      height: 20px;
      background: #0b0b0d;
      border-radius: 12px;
      z-index: 3;
      border: 1px solid rgba(255, 255, 255, 0.04);
    }
    .phone-screen {
      width: 100%;
      height: 100%;
      border-radius: 34px;
      overflow: hidden;
      background: #0b0b0d;
    }
    .phone-screen img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: top center;
      display: block;
    }
  `
}

function buildDesktopPreviewHtml({ screenUri, logotypeUri }) {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  ${FONT_LINK}
  <style>
    ${baseStyles()}
    ${deviceCss()}
    .wrap {
      position: relative;
      z-index: 2;
      width: 100%;
      height: 100%;
      padding: 48px 64px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .stage {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      padding-top: 8px;
    }
    .footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-top: 1px solid #2b2d31;
      padding-top: 18px;
      font-size: 14px;
      color: #8a8f98;
    }
  </style>
</head>
<body>
  <div class="canvas">
    <div class="grid-lines"></div>
    <div class="halo" style="width: 960px; height: 640px; left: 50%; top: 50%; transform: translate(-50%, -48%); opacity: 0.9;"></div>
    <svg width="1600" height="1000" viewBox="0 0 1600 1000" fill="none" style="position:absolute;inset:0;pointer-events:none;">
      <path d="M 1140 0 L 1360 220 L 1600 220" stroke="#c72c3b" stroke-width="1.75" stroke-opacity="0.82"/>
      <path d="M 0 770 L 140 770 L 260 890 L 260 1000" stroke="#c72c3b" stroke-width="1.5" stroke-opacity="0.5"/>
    </svg>
    <div class="wrap">
      <div class="header">
        <img class="logo-img" src="${logotypeUri}" style="height:64px; margin-left:-8px;" alt="Zuse Labs" />
        <span class="mono" style="font-size:12px; color:#8a8f98;">DESKTOP VIEWPORT · 1440×900</span>
      </div>
      <div class="stage">
        ${laptopMockupHtml({ screenUri, widthPx: 1120 })}
      </div>
      <div class="footer">
        <span style="color:#f1f1f1; font-weight:500;">zuselabs.com.br</span>
        <span class="mono" style="font-size:12px;">@getzuse · ENGENHARIA DIGITAL</span>
      </div>
    </div>
  </div>
</body>
</html>`
}

function buildMobilePreviewHtml({ screenUri, logotypeUri }) {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  ${FONT_LINK}
  <style>
    ${baseStyles()}
    ${deviceCss()}
    .wrap {
      position: relative;
      z-index: 2;
      width: 100%;
      height: 100%;
      padding: 54px 64px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .stage {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-top: 1px solid #2b2d31;
      padding-top: 20px;
      font-size: 15px;
      color: #8a8f98;
    }
  </style>
</head>
<body>
  <div class="canvas">
    <div class="grid-lines"></div>
    <div class="halo" style="width: 780px; height: 780px; left: 50%; top: 52%; transform: translate(-50%, -50%); opacity: 0.95;"></div>
    <svg width="1080" height="1350" viewBox="0 0 1080 1350" fill="none" style="position:absolute;inset:0;pointer-events:none;">
      <path d="M 680 0 L 900 220 L 1080 220" stroke="#c72c3b" stroke-width="1.75" stroke-opacity="0.85"/>
      <path d="M 0 1040 L 130 1040 L 260 1170 L 260 1350" stroke="#c72c3b" stroke-width="1.5" stroke-opacity="0.55"/>
    </svg>
    <div class="wrap">
      <div class="header">
        <img class="logo-img" src="${logotypeUri}" style="height:68px; margin-left:-8px;" alt="Zuse Labs" />
        <span class="mono" style="font-size:12px; color:#8a8f98;">MOBILE · 390×844</span>
      </div>
      <div class="stage">
        ${phoneMockupHtml({ screenUri, widthPx: 410 })}
      </div>
      <div class="footer">
        <span style="color:#f1f1f1; font-weight:500;">zuselabs.com.br</span>
        <span class="mono" style="font-size:12px;">@getzuse</span>
      </div>
    </div>
  </div>
</body>
</html>`
}

function buildShowcasePreviewHtml({ desktopUri, mobileUri, logotypeUri }) {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  ${FONT_LINK}
  <style>
    ${baseStyles()}
    ${deviceCss()}
    .wrap {
      position: relative;
      z-index: 2;
      width: 100%;
      height: 100%;
      padding: 46px 64px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .stage {
      position: relative;
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: flex-start;
      padding-left: 44px;
    }
    .phone-float {
      position: absolute;
      right: 68px;
      bottom: 24px;
      z-index: 4;
    }
    .footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-top: 1px solid #2b2d31;
      padding-top: 18px;
      font-size: 14px;
      color: #8a8f98;
    }
  </style>
</head>
<body>
  <div class="canvas">
    <div class="grid-lines"></div>
    <div class="halo" style="width: 920px; height: 700px; left: 46%; top: 52%; transform: translate(-50%, -50%); opacity: 0.9;"></div>
    <div class="halo" style="width: 520px; height: 520px; right: 40px; bottom: -40px; opacity: 0.8;"></div>
    <svg width="1600" height="1000" viewBox="0 0 1600 1000" fill="none" style="position:absolute;inset:0;pointer-events:none;">
      <path d="M 1110 0 L 1340 230 L 1600 230" stroke="#c72c3b" stroke-width="1.75" stroke-opacity="0.88"/>
      <path d="M 1170 0 L 1370 200 L 1600 200" stroke="#2b2d31" stroke-width="1"/>
      <path d="M 0 790 L 130 790 L 230 890 L 230 1000" stroke="#c72c3b" stroke-width="1.5" stroke-opacity="0.5"/>
    </svg>
    <div class="wrap">
      <div class="header">
        <img class="logo-img" src="${logotypeUri}" style="height:64px; margin-left:-8px;" alt="Zuse Labs" />
        <span class="mono" style="font-size:12px; color:#8a8f98;">PLATAFORMA WEB · DESKTOP + MOBILE</span>
      </div>
      <div class="stage">
        ${laptopMockupHtml({ screenUri: desktopUri, widthPx: 1040 })}
        <div class="phone-float">
          ${phoneMockupHtml({ screenUri: mobileUri, widthPx: 295 })}
        </div>
      </div>
      <div class="footer">
        <span style="color:#f1f1f1; font-weight:500;">Você sonha, a gente compila.</span>
        <span class="mono" style="font-size:12px;">zuselabs.com.br · @getzuse</span>
      </div>
    </div>
  </div>
</body>
</html>`
}

function buildFeedDigitalHtml({ mobileUri, logotypeUri }) {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  ${FONT_LINK}
  <style>
    ${baseStyles()}
    ${deviceCss()}
    .wrap {
      position: relative;
      z-index: 2;
      width: 100%;
      height: 100%;
      padding: 64px 72px 0 72px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .top {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .copy {
      margin-top: 44px;
      display: flex;
      gap: 24px;
      align-items: stretch;
    }
    .red-bar {
      width: 4px;
      flex-shrink: 0;
      background: #c72c3b;
      margin: 6px 0;
    }
    .headline {
      font-size: 62px;
      font-weight: 700;
      line-height: 1.04;
      letter-spacing: -0.03em;
      text-transform: uppercase;
    }
    .sub {
      margin-top: 18px;
      font-size: 22px;
      line-height: 1.42;
      color: #9ca3af;
      max-width: 780px;
    }
    .device-stage {
      flex: 1;
      display: flex;
      align-items: flex-end;
      justify-content: center;
      margin-top: 34px;
      overflow: hidden;
    }
    .phone-crop {
      transform: translateY(68px);
    }
  </style>
</head>
<body>
  <div class="canvas">
    <div class="grid-lines"></div>
    <div class="halo" style="width: 760px; height: 760px; left: 50%; bottom: -160px; transform: translateX(-50%); opacity: 1;"></div>
    <svg width="1080" height="1350" viewBox="0 0 1080 1350" fill="none" style="position:absolute;inset:0;pointer-events:none;">
      <path d="M 650 0 L 890 240 L 1080 240" stroke="#c72c3b" stroke-width="1.8" stroke-opacity="0.9"/>
      <path d="M 710 0 L 920 210 L 1080 210" stroke="#2b2d31" stroke-width="1"/>
      <path d="M 0 860 L 150 860 L 290 1000 L 290 1350" stroke="#c72c3b" stroke-width="1.5" stroke-opacity="0.5"/>
    </svg>
    <div class="wrap">
      <div>
        <div class="top">
          <img class="logo-img" src="${logotypeUri}" style="height:72px; margin-left:-8px;" alt="Zuse Labs" />
          <span class="mono" style="font-size:13px; color:#8a8f98;">@getzuse</span>
        </div>
        <div class="copy">
          <div class="red-bar"></div>
          <div>
            <h1 class="headline">SEU NEGÓCIO AINDA<br/><span class="accent">NÃO ESTÁ NO DIGITAL?</span></h1>
            <p class="sub">Engenharia de software, presença web de alta conversão e sistemas que eliminam retrabalho.</p>
          </div>
        </div>
      </div>
      <div class="device-stage">
        <div class="phone-crop">
          ${phoneMockupHtml({ screenUri: mobileUri, widthPx: 410 })}
        </div>
      </div>
    </div>
  </div>
</body>
</html>`
}

function buildFeedGoogleHtml({ desktopUri, logotypeUri }) {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  ${FONT_LINK}
  <style>
    ${baseStyles()}
    ${deviceCss()}
    .wrap {
      position: relative;
      z-index: 2;
      width: 100%;
      height: 100%;
      padding: 64px 72px 54px 72px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .top {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .copy {
      margin-top: 40px;
      display: flex;
      gap: 24px;
      align-items: stretch;
    }
    .red-bar {
      width: 4px;
      flex-shrink: 0;
      background: #c72c3b;
      margin: 6px 0;
    }
    .headline {
      font-size: 62px;
      font-weight: 700;
      line-height: 1.04;
      letter-spacing: -0.03em;
      text-transform: uppercase;
    }
    .sub {
      margin-top: 18px;
      font-size: 24px;
      line-height: 1.4;
      color: #b4b8c2;
    }
    .device-stage {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-top: 24px;
    }
    .footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-top: 1px solid #2b2d31;
      padding-top: 20px;
      font-size: 16px;
      color: #8a8f98;
    }
  </style>
</head>
<body>
  <div class="canvas">
    <div class="grid-lines"></div>
    <div class="halo" style="width: 820px; height: 640px; left: 50%; top: 65%; transform: translate(-50%, -50%); opacity: 0.95;"></div>
    <svg width="1080" height="1350" viewBox="0 0 1080 1350" fill="none" style="position:absolute;inset:0;pointer-events:none;">
      <path d="M 650 0 L 890 240 L 1080 240" stroke="#c72c3b" stroke-width="1.8" stroke-opacity="0.9"/>
      <path d="M 0 1120 L 140 1120 L 240 1220 L 240 1350" stroke="#c72c3b" stroke-width="1.5" stroke-opacity="0.5"/>
    </svg>
    <div class="wrap">
      <div>
        <div class="top">
          <img class="logo-img" src="${logotypeUri}" style="height:72px; margin-left:-8px;" alt="Zuse Labs" />
          <span class="mono" style="font-size:13px; color:#8a8f98;">SEO TÉCNICO · PERFORMANCE</span>
        </div>
        <div class="copy">
          <div class="red-bar"></div>
          <div>
            <h1 class="headline">SUA EMPRESA PRECISA<br/>APARECER NO <span class="accent">GOOGLE.</span></h1>
            <p class="sub">Quem não é visto não é lembrado.</p>
          </div>
        </div>
      </div>

      <div class="device-stage">
        ${laptopMockupHtml({ screenUri: desktopUri, widthPx: 890 })}
      </div>

      <div class="footer">
        <span style="color:#f1f1f1; font-weight:500;">zuselabs.com.br</span>
        <span class="mono" style="font-size:13px;">@getzuse</span>
      </div>
    </div>
  </div>
</body>
</html>`
}

function buildStoryNivelHtml({ mobileUri, logotypeUri }) {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  ${FONT_LINK}
  <style>
    ${baseStyles()}
    ${deviceCss()}
    .wrap {
      position: relative;
      z-index: 2;
      width: 100%;
      height: 100%;
      padding: 120px 76px 136px 76px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .top {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .copy {
      margin-top: 52px;
      display: flex;
      gap: 24px;
      align-items: stretch;
    }
    .red-bar {
      width: 4px;
      flex-shrink: 0;
      background: #c72c3b;
      margin: 8px 0;
    }
    .headline {
      font-size: 78px;
      font-weight: 700;
      line-height: 1.02;
      letter-spacing: -0.03em;
      text-transform: uppercase;
    }
    .slogan {
      margin-top: 22px;
      font-size: 30px;
      font-weight: 300;
      color: #d1d5db;
      letter-spacing: -0.01em;
    }
    .device-stage {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 28px 0;
    }
    .cta-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-top: 1px solid #2b2d31;
      padding-top: 28px;
    }
    .cta-label {
      font-size: 14px;
      color: #8a8f98;
      margin-bottom: 6px;
    }
    .cta-link {
      font-size: 28px;
      font-weight: 500;
      color: #ffffff;
      letter-spacing: -0.01em;
    }
    .cta-arrow {
      width: 56px;
      height: 56px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: #c72c3b;
      color: #ffffff;
      font-size: 28px;
      font-weight: 500;
    }
  </style>
</head>
<body>
  <div class="canvas">
    <div class="grid-lines"></div>
    <div class="halo" style="width: 860px; height: 860px; left: 50%; top: 56%; transform: translate(-50%, -50%); opacity: 1;"></div>
    <svg width="1080" height="1920" viewBox="0 0 1080 1920" fill="none" style="position:absolute;inset:0;pointer-events:none;">
      <path d="M 620 0 L 890 270 L 1080 270" stroke="#c72c3b" stroke-width="2" stroke-opacity="0.9"/>
      <path d="M 685 0 L 920 235 L 1080 235" stroke="#2b2d31" stroke-width="1"/>
      <path d="M 0 1440 L 130 1440 L 290 1600 L 290 1920" stroke="#c72c3b" stroke-width="1.6" stroke-opacity="0.55"/>
    </svg>
    <div class="wrap">
      <div>
        <div class="top">
          <img class="logo-img" src="${logotypeUri}" style="height:80px; margin-left:-10px;" alt="Zuse Labs" />
          <span class="mono" style="font-size:14px; color:#8a8f98;">@getzuse</span>
        </div>
        <div class="copy">
          <div class="red-bar"></div>
          <div>
            <h1 class="headline">HORA DE MUDAR<br/><span class="accent">DE NÍVEL.</span></h1>
            <p class="slogan">Você sonha, a gente <span class="accent" style="font-weight:500;">compila.</span></p>
          </div>
        </div>
      </div>

      <div class="device-stage">
        ${phoneMockupHtml({ screenUri: mobileUri, widthPx: 425 })}
      </div>

      <div class="cta-bar">
        <div>
          <div class="mono cta-label">DIAGNÓSTICO TÉCNICO</div>
          <div class="cta-link">zuselabs.com.br/contato</div>
        </div>
        <div class="cta-arrow">→</div>
      </div>
    </div>
  </div>
</body>
</html>`
}

async function renderHtmlAsset(browser, { html, width, height, outputPath, format = "png", quality = 90 }) {
  const ctx = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 2,
    colorScheme: "dark",
  })
  const page = await ctx.newPage()
  await page.setContent(html, { waitUntil: "networkidle" })
  const fontLoaded = await page.evaluate(async () => {
    await document.fonts.ready
    return document.fonts.check('700 48px "Space Grotesk"')
  })
  await page.waitForTimeout(200)

  const pngBuf = await page.screenshot({
    type: "png",
    clip: { x: 0, y: 0, width, height },
  })
  await ctx.close()

  // Downsample 2x -> 1x com lanczos3 para nitidez máxima de texto e bordas
  const pipeline = sharp(pngBuf).resize(width, height, { kernel: sharp.kernel.lanczos3 })

  if (format === "webp") {
    await pipeline.webp({ quality, effort: 6 }).toFile(outputPath)
  } else {
    await pipeline.png({ compressionLevel: 9 }).toFile(outputPath)
  }

  const stat = await fs.stat(outputPath)
  console.log(
    `  ✓ ${path.relative(ROOT, outputPath)} (${width}×${height}, ${(stat.size / 1024).toFixed(1)} KB, SpaceGrotesk=${fontLoaded})`,
  )
}

async function launchBrowser() {
  for (const opts of [{ headless: true }, { headless: true, channel: "chrome" }, { headless: true, channel: "msedge" }]) {
    try {
      return await chromium.launch(opts)
    } catch {
      // tenta próximo canal disponível
    }
  }
  throw new Error("Nenhum navegador Chromium/Chrome/Edge disponível para o Playwright.")
}

async function main() {
  await ensureDirs()
  await generateIcons()

  const logotypeUri = await svgToDataUri(LOGOTYPE_PATH)
  const browser = await launchBrowser()

  try {
    const screens = await captureRealSiteScreens(browser)

    console.log("3/4 Renderizando OG Images (1200×630)...")
    const ogSpecs = [
      {
        out: path.join(OG_DIR, "zuse-labs-home.png"),
        variant: "home",
        headlineHtml: 'VOCÊ SONHA,<br/>A GENTE <span class="accent">COMPILA.</span>',
        subtitle:
          "Software sob medida, suporte e segurança de TI e inteligência artificial aplicada para operações reais.",
        footerRight: "ENGENHARIA DE SOFTWARE · TI · IA",
      },
      {
        out: path.join(OG_DIR, "zuse-labs-contato.png"),
        variant: "contato",
        headlineHtml: 'HORA DE MUDAR<br/><span class="accent">DE NÍVEL.</span>',
        subtitle:
          "Briefing técnico em 4 etapas para mapear gargalos e estruturar a arquitetura digital da sua operação.",
        footerRight: "DIAGNÓSTICO TÉCNICO · @GETZUSE",
      },
      {
        out: path.join(OG_DIR, "zuse-labs-projetos.png"),
        variant: "projetos",
        headlineHtml: 'ENGENHARIA EM<br/><span class="accent">PRODUÇÃO.</span>',
        subtitle:
          "Sistemas sob medida, ERPs multiusuário, portais institucionais e automações rodando em escala real.",
        footerRight: "SISTEMAS E PLATAFORMAS · ZUSE LABS",
      },
    ]

    for (const og of ogSpecs) {
      await renderHtmlAsset(browser, {
        html: buildOgHtml({ width: 1200, height: 630, logotypeUri, ...og }),
        width: 1200,
        height: 630,
        outputPath: og.out,
        format: "png",
      })
    }

    // Fallback legado e App Router OG/Twitter
    const homeOg = path.join(OG_DIR, "zuse-labs-home.png")
    await fs.copyFile(homeOg, path.join(PUBLIC, "og-image.png"))
    await fs.copyFile(homeOg, path.join(APP, "opengraph-image.png"))
    await fs.copyFile(homeOg, path.join(APP, "twitter-image.png"))
    console.log("  ✓ Sincronizados public/og-image.png, app/opengraph-image.png e app/twitter-image.png")

    console.log("4/4 Renderizando mockups escuros e peças @getzuse em WebP...")
    await renderHtmlAsset(browser, {
      html: buildDesktopPreviewHtml({ screenUri: screens.desktopHero, logotypeUri }),
      width: 1600,
      height: 1000,
      outputPath: path.join(PREVIEWS_DIR, "zuse-labs-site-desktop.webp"),
      format: "webp",
      quality: 88,
    })

    await renderHtmlAsset(browser, {
      html: buildMobilePreviewHtml({ screenUri: screens.mobileHero, logotypeUri }),
      width: 1080,
      height: 1350,
      outputPath: path.join(PREVIEWS_DIR, "zuse-labs-site-mobile.webp"),
      format: "webp",
      quality: 88,
    })

    await renderHtmlAsset(browser, {
      html: buildShowcasePreviewHtml({
        desktopUri: screens.desktopHero,
        mobileUri: screens.mobileHero,
        logotypeUri,
      }),
      width: 1600,
      height: 1000,
      outputPath: path.join(PREVIEWS_DIR, "zuse-labs-site-showcase.webp"),
      format: "webp",
      quality: 88,
    })

    await renderHtmlAsset(browser, {
      html: buildFeedDigitalHtml({ mobileUri: screens.mobileHero, logotypeUri }),
      width: 1080,
      height: 1350,
      outputPath: path.join(PREVIEWS_DIR, "zuse-labs-feed-digital.webp"),
      format: "webp",
      quality: 88,
    })

    await renderHtmlAsset(browser, {
      html: buildFeedGoogleHtml({ desktopUri: screens.desktopHero, logotypeUri }),
      width: 1080,
      height: 1350,
      outputPath: path.join(PREVIEWS_DIR, "zuse-labs-feed-google.webp"),
      format: "webp",
      quality: 88,
    })

    await renderHtmlAsset(browser, {
      html: buildStoryNivelHtml({ mobileUri: screens.mobileHero, logotypeUri }),
      width: 1080,
      height: 1920,
      outputPath: path.join(PREVIEWS_DIR, "zuse-labs-story-nivel.webp"),
      format: "webp",
      quality: 88,
    })

    console.log("Todos os ativos visuais da Zuse Labs foram gerados com sucesso!")
  } finally {
    await browser.close()
  }
}

main().catch((err) => {
  console.error("Erro ao gerar ativos da marca:", err)
  process.exit(1)
})
