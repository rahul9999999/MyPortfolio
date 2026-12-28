"use client"

import { Badge } from "@/components/ui/badge"
import { Reveal, RevealGroup } from "@/components/reveal"
import { SectionHead, SectionShell } from "@/components/section-shell"
import { EDUCATION, EXPERIENCE } from "@/lib/content"

export function Experience(): React.ReactElement {
  return (
    <section id="experience" aria-labelledby="exp-h" className="section-band">
      <SectionShell>
        <SectionHead
          stacked
          numeral="02"
          label="Experience"
          aside="2024 – 2026"
          titleId="exp-h"
          title="Building production e-commerce and food-tech platforms end-to-end."
        />

        <RevealGroup className="border-t border-hairline">
          {EXPERIENCE.map((item) => (
            <Reveal
              key={`${item.company}-${item.period}`}
              className="grid grid-cols-1 gap-6 border-b border-hairline py-8 lg:grid-cols-12 lg:gap-8"
            >
              <div className="flex min-w-0 flex-col gap-1.5 lg:col-span-4">
                <span className="eyebrow text-muted-ink uppercase">
                  {item.period}
                </span>
                <h3 className="mt-1 text-xl font-normal tracking-[-0.015em] text-ink">
                  {item.company}
                </h3>
                <p className="text-sm text-body">{item.location}</p>
                <div className="mt-2">
                  <Badge
                    variant="outline"
                    className="rounded-full border-hairline bg-surface-card px-2.5 py-0.5 font-mono text-[10px] tracking-[0.1em] text-ink uppercase"
                  >
                    {item.badge}
                  </Badge>
                </div>
              </div>

              <div className="min-w-0 lg:col-span-8">
                <p className="text-[1.25rem] tracking-[-0.0125em] text-ink">
                  {item.role}
                </p>
                <p className="mt-2 max-w-[64ch] text-[15px] leading-[1.6] text-body">
                  {item.summary}
                </p>

                <ul className="mt-4 space-y-2">
                  {item.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm leading-[1.6] text-body"
                    >
                      <span
                        aria-hidden
                        className="mt-2 size-1 shrink-0 rounded-full bg-hairline-strong"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-2">
                  {item.stack.map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="rounded-full border-hairline px-2 font-mono text-[10px] tracking-[0.1em] text-muted-ink uppercase"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </RevealGroup>

        <RevealGroup className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-4">
            <span className="eyebrow text-muted-ink uppercase">Education</span>
            <p className="mt-2 text-sm leading-[1.6] text-body">
              Computer science fundamentals and engineering foundation.
            </p>
          </Reveal>

          <Reveal className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
            {EDUCATION.map((edu) => (
              <div
                key={edu.degree}
                className="flex flex-col justify-between rounded-lg border border-hairline bg-surface-card p-5"
              >
                <div>
                  <span className="eyebrow text-muted-ink">{edu.period}</span>
                  <h3 className="mt-2 text-base font-medium tracking-[-0.01em] text-ink">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm text-body">{edu.institution}</p>
                </div>
                <p className="mt-3 font-mono text-[11px] tracking-[0.06em] text-muted-ink">
                  {edu.location}
                </p>
              </div>
            ))}
          </Reveal>
        </RevealGroup>
      </SectionShell>
    </section>
  )
}
