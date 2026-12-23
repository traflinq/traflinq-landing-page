"use client"

import { useTranslations } from "next-intl"
import FadeContent from "@/components/FadeContent"
import { SectionHeading } from "@/components/section-heading"

export function OperationsSection() {
  const t = useTranslations("landing.operations")

  const rows = [
    { label: t("rows.dimension"), key: "dimension" },
    { label: t("rows.capabilities"), key: "capabilities" },
    { label: t("rows.audience"), key: "audience" },
  ] as const

  return (
    <section id="operations" className="scroll-mt-20 overflow-hidden border-t border-border bg-surface-raised py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <SectionHeading title={t("title")} className="mb-12" />

        <FadeContent delay={150} className="panel divide-y divide-border rounded-2xl">
          {rows.map((row) => (
            <div key={row.key} className="grid gap-2 px-6 py-6 sm:grid-cols-[200px_1fr] sm:gap-8">
              <p className="text-xs font-medium text-muted-foreground">{row.label}</p>
              <p
                className={`leading-7 ${
                  row.key === "dimension" ? "text-lg font-semibold text-foreground" : "text-[15px] text-fg-secondary"
                }`}
              >
                {t(`commute.${row.key}`)}
              </p>
            </div>
          ))}
        </FadeContent>
      </div>
    </section>
  )
}
