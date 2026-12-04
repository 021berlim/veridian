"use client"

import { useState } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { Code2, Database, Layers, Maximize2, Sparkles } from "lucide-react"
import {
  SiAndroid,
  SiDocker,
  SiElectron,
  SiFastapi,
  SiFramer,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReact,
  SiRedis,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si"
import type { Project, ScreenSource } from "@/data/projects"
import { getProjectMedia } from "@/data/projects"
import { MediaZoomModal } from "./media-zoom-modal"

function StackIcon({ tech }: { tech: string }) {
  const key = tech.toLowerCase()
  const cls = "h-3.5 w-3.5 shrink-0 text-[#a1a7b3]"
  if (key.includes("next")) return <SiNextdotjs className={cls} />
  if (key.includes("typescript")) return <SiTypescript className={cls} />
  if (key.includes("tailwind")) return <SiTailwindcss className={cls} />
  if (key.includes("framer")) return <SiFramer className={cls} />
  if (key.includes("vercel")) return <SiVercel className={cls} />
  if (key.includes("electron")) return <SiElectron className={cls} />
  if (key.includes("node")) return <SiNodedotjs className={cls} />
  if (key.includes("postgres")) return <SiPostgresql className={cls} />
  if (key.includes("react")) return <SiReact className={cls} />
  if (key.includes("prisma")) return <SiPrisma className={cls} />
  if (key.includes("android")) return <SiAndroid className={cls} />
  if (key.includes("redis")) return <SiRedis className={cls} />
  if (key.includes("docker")) return <SiDocker className={cls} />
  if (key.includes("python")) return <SiPython className={cls} />
  if (key.includes("fastapi")) return <SiFastapi className={cls} />
  if (key.includes("openai") || key.includes("openrouter")) return <Sparkles className={cls} />
  if (key.includes("qdrant")) return <Database className={cls} />
  return <Code2 className={cls} />
}

interface CaseArticleProps {
  project: Project
}

export function CaseArticle({ project }: CaseArticleProps) {
  const mediaList = getProjectMedia(project)
  const [zoomIndex, setZoomIndex] = useState<number | null>(null)

  const galleryImages = mediaList.filter((m) => m.type !== "video")
  const videoItems = mediaList.filter((m) => m.type === "video")
  const editorial = project.editorial

  // Parágrafos de abertura: usa editorial.summary ou cai para contexto/desafio/solução/resultado
  const introParagraphs =
    editorial?.summary && editorial.summary.length > 0
      ? editorial.summary
      : [project.context, project.challenge, project.solution, project.result].filter(
          (p): p is string => Boolean(p && p.trim()),
        )

  const handleOpenZoom = (mediaSrc: string) => {
    const idx = mediaList.findIndex((m) => m.src === mediaSrc)
    setZoomIndex(idx >= 0 ? idx : 0)
  }

  return (
    <article className="w-full pb-16 text-white">
      {/* ==============================================================
          1. CABEÇALHO DA NEWSLETTER — TÍTULO, RESUMO E STACK COMPACTA
          Alinhado exatamente às bordas das imagens (mesma coluna max-w-4xl)
          ============================================================== */}
      <header className="mt-8 border-b border-[#2b2d31] pb-8 space-y-5">
        <h1 className="font-sans text-4xl font-light tracking-[-0.03em] text-white sm:text-5xl md:text-6xl">
          {project.name}
        </h1>

        <p className="font-sans text-lg font-light leading-relaxed text-[#a1a7b4] sm:text-xl">
          {project.tagline}
        </p>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center gap-2 rounded-md border border-[#2b2d31] bg-[#121316] px-3 py-1.5 font-mono text-xs text-[#d4d7dd]"
            >
              <StackIcon tech={tech} />
              <span>{tech}</span>
            </span>
          ))}
        </div>
      </header>

      {/* ==============================================================
          2. CORPO EM FORMATO NEWSLETTER
          Primeiro o usuário entende o problema, a solução e os ganhos;
          depois figuras mescladas alinhadas de borda a borda (sem cards).
          ============================================================== */}
      <div className="mt-10 space-y-12">
        {/* Abertura editorial com texto até a borda da imagem */}
        {introParagraphs.length > 0 && (
          <div className="w-full space-y-5 text-base font-normal leading-[1.8] text-neutral-300 sm:text-[1.0625rem]">
            {introParagraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        )}

        {/* Seções narrativas mescladas com figuras alinhadas de borda a borda */}
        {editorial?.sections?.map((sec, idx) => (
          <section key={sec.title} className="w-full space-y-5 border-t border-[#2b2d31]/60 pt-10">
            <h2 className="font-sans text-2xl font-light tracking-tight text-white sm:text-3xl">
              {sec.title}
            </h2>

            <div className="w-full space-y-4 text-base font-normal leading-[1.8] text-neutral-300 sm:text-[1.0625rem]">
              {sec.paragraphs.map((p, pIdx) => (
                <p key={pIdx}>{p}</p>
              ))}
            </div>

            {sec.quote && (
              <blockquote className="my-6 border-l-2 border-[#c72c3b] py-1.5 pl-6 font-sans text-lg font-light italic leading-relaxed text-white sm:text-xl">
                “{sec.quote}”
              </blockquote>
            )}

            {sec.figure && (
              <figure className="pt-2 space-y-2.5">
                <div
                  onClick={() => handleOpenZoom(sec.figure!.src)}
                  className="group relative aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-xl border border-[#2b2d31] bg-[#0c0d10] transition-colors hover:border-[#c72c3b]"
                >
                  <Image
                    src={sec.figure.src}
                    alt={sec.figure.title || sec.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 896px"
                    className="pointer-events-none select-none object-cover object-top transition-transform duration-500 group-hover:scale-[1.01]"
                  />
                </div>
                {sec.figure.title && (
                  <figcaption className="flex items-center justify-between px-0.5 font-mono text-xs text-[#8a8f98]">
                    <span>
                      Fig. 0{idx + 1} — {sec.figure.title}
                    </span>
                    <span className="text-[#c72c3b]">Ampliar ↗</span>
                  </figcaption>
                )}
              </figure>
            )}
          </section>
        ))}

        {/* ==============================================================
            3. GALERIA DE IMAGENS (MESMA LARGURA DO TEXTO)
            ============================================================== */}
        {galleryImages.length > 0 && (
          <section
            aria-label="Galeria de telas"
            className="w-full space-y-6 border-t border-[#2b2d31] pt-10"
          >
            <div className="flex items-baseline justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <Layers className="h-4 w-4 text-[#c72c3b]" />
                <h2 className="font-sans text-2xl font-light tracking-tight text-white">
                  Galeria
                </h2>
              </div>
              <span className="font-mono text-xs text-[#8a8f98]">
                {galleryImages.length} {galleryImages.length === 1 ? "imagem" : "imagens"} · clique para ampliar
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {galleryImages.map((img) => (
                <motion.div
                  key={img.src}
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => handleOpenZoom(img.src)}
                  className="group relative aspect-[16/10] cursor-zoom-in overflow-hidden rounded-xl border border-[#2b2d31] bg-[#0c0d10] transition-colors hover:border-[#c72c3b]"
                >
                  <Image
                    src={img.src}
                    alt={img.title || project.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 300px"
                    className="pointer-events-none select-none object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />

                  {img.title && (
                    <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/85 via-transparent to-transparent p-3.5 opacity-0 transition-opacity group-hover:opacity-100">
                      <p className="line-clamp-2 font-mono text-[11px] text-white">
                        {img.title}
                      </p>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* ==============================================================
            4. VÍDEO DE DEMONSTRAÇÃO (ABAIXO DA GALERIA, SEM POLUIR A TELA)
            ============================================================== */}
        {videoItems.length > 0 && (
          <section
            aria-label="Demonstração em vídeo"
            className="w-full space-y-5 border-t border-[#2b2d31] pt-10"
          >
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="font-sans text-2xl font-light tracking-tight text-white">
                Demonstração em vídeo
              </h2>
              <span className="font-mono text-xs text-[#8a8f98]">
                Navegação real em produção
              </span>
            </div>

            <div className="space-y-6">
              {videoItems.map((vid) => (
                <figure key={vid.src} className="space-y-2.5">
                  <div
                    onClick={() => handleOpenZoom(vid.src)}
                    className="group relative aspect-video w-full cursor-zoom-in overflow-hidden rounded-xl border border-[#2b2d31] bg-[#0c0d10] transition-colors hover:border-[#c72c3b]"
                  >
                    <video
                      src={vid.src}
                      poster={vid.poster}
                      autoPlay
                      loop
                      muted
                      playsInline
                      controls={false}
                      disablePictureInPicture
                      preload="auto"
                      onPause={(e) => {
                        void e.currentTarget.play().catch(() => {})
                      }}
                      className="pointer-events-none h-full w-full select-none bg-[#0b0b0d] object-contain"
                    />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleOpenZoom(vid.src)
                      }}
                      aria-label="Expandir vídeo em tela cheia"
                      className="absolute right-4 bottom-4 text-[#c72c3b] drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] transition-transform duration-200 hover:scale-110 hover:text-[#e03848]"
                    >
                      <Maximize2 className="h-5 w-5" />
                    </button>
                  </div>
                  {vid.title && (
                    <figcaption className="px-0.5 font-mono text-xs text-[#8a8f98]">
                      <span>{vid.title}</span>
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Lightbox Zoom Modal em Tela Cheia */}
      <MediaZoomModal
        isOpen={zoomIndex !== null}
        items={mediaList}
        currentIndex={zoomIndex ?? 0}
        onClose={() => setZoomIndex(null)}
        onNavigate={(newIdx) => setZoomIndex(newIdx)}
      />
    </article>
  )
}

export default CaseArticle
