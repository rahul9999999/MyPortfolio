import Link from "next/link"

import { SectionShell } from "@/components/section-shell"
import { FOOTER_COLUMNS } from "@/lib/content"

export function SiteFooter(): React.ReactElement {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-canvas pt-14 pb-10">
      <SectionShell>
        <div className="grid grid-cols-1 gap-8 min-[460px]:grid-cols-2 md:grid-cols-5 md:gap-x-8">
          <div className="min-w-0 min-[460px]:col-span-2">
            <Link
              href="#hero"
              className="inline-flex items-baseline gap-1.5 text-[15px] font-medium tracking-[-0.01em] text-ink"
            >
              <span className="size-1.5 -translate-y-px rounded-full bg-primary" />
              Rahul Panda
            </Link>
            <p className="mt-3 max-w-[32ch] text-sm leading-[1.55] text-body">
              Software Engineer &amp; Full-Stack Developer crafting reliable
              Next.js, React, and TypeScript applications.
            </p>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="min-w-0">
              <h4 className="caption-uppercase mb-4 text-muted-ink">
                {col.title}
              </h4>
              <ul className="flex flex-col gap-2">
                {col.links.map(([label, href]) => {
                  const isExternal = href.startsWith("http")
                  return (
                    <li key={label} className="min-w-0">
                      <Link
                        href={href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className="inline-block max-w-full text-sm [overflow-wrap:anywhere] text-body transition-colors hover:text-ink"
                      >
                        {label}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}

          <div className="min-w-0">
            <h4 className="caption-uppercase mb-4 text-muted-ink">Now</h4>
            <ul className="flex flex-col gap-2 text-sm">
              <li className="text-ink">Open to new roles</li>
              <li className="text-body">Bhubaneswar · India</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-hairline-soft pt-6 font-mono text-[11px] tracking-[0.06em] text-muted-ink">
          <span>
            © {year} · Built by{" "}
            <Link
              href="https://github.com/rahul9999999"
              target="_blank"
              rel="noopener noreferrer"
              className="text-body transition-colors hover:text-ink"
            >
              Rahul Kumar Panda
            </Link>
          </span>
          <span>last updated 12 / 26</span>
        </div>
      </SectionShell>
    </footer>
  )
}
