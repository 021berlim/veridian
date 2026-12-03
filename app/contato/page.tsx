import { Suspense } from "react"
import { ContactOnboarding } from "@/components/contact/contact-onboarding"
import { JsonLd } from "@/components/seo/json-ld"
import { getContatoStructuredData, getPageMetadata } from "@/lib/seo"

export const metadata = getPageMetadata("contato")

export default function ContatoPage() {
  return (
    <>
      <JsonLd data={getContatoStructuredData()} />
      <Suspense
        fallback={
          <main className="min-h-[100dvh] bg-[#0b0b0d] text-white">
            <h1 className="sr-only">Iniciar Projeto — Diagnóstico Técnico | Zuse Labs</h1>
          </main>
        }
      >
        <ContactOnboarding />
      </Suspense>
    </>
  )
}
