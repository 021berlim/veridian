"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import type { ServiceFaq } from "@/data/services"

export function ServiceFaqAccordion({ faqs }: { faqs: readonly ServiceFaq[] }) {
  return (
    <Accordion type="single" collapsible className="w-full border-t border-[#2b2d31]">
      {faqs.map((faq, index) => (
        <AccordionItem
          key={faq.question}
          value={`service-faq-${index}`}
          className="border-b border-[#2b2d31] px-0 transition-colors"
        >
          <AccordionTrigger className="py-4 text-left font-sans text-lg font-light tracking-tight text-white hover:no-underline hover:text-[#c72c3b] sm:py-5 sm:text-xl">
            {faq.question}
          </AccordionTrigger>
          <AccordionContent className="pb-6 font-sans text-sm font-normal leading-relaxed text-[#8a8f98] sm:text-base">
            {faq.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
