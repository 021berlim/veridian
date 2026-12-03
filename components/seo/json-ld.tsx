import { serializeJsonLd } from "@/lib/seo"

interface JsonLdProps {
  data: Record<string, unknown> | Array<Record<string, unknown>>
}

export function JsonLd({ data }: JsonLdProps) {
  const payload =
    !Array.isArray(data) && "@graph" in data
      ? {
          "@context": (data["@context"] as string | undefined) || "https://schema.org",
          ...data,
        }
      : {
          "@context": "https://schema.org",
          "@graph": (Array.isArray(data) ? data : [data]).map((item) => {
            const { ["@context"]: _context, ...rest } = item
            return rest
          }),
        }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: serializeJsonLd(payload),
      }}
    />
  )
}
