"use client"

import * as React from "react"
import Link from "next/link"
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Transition,
} from "motion/react"
import { ArrowUpRightIcon, BriefcaseIcon, XIcon } from "@phosphor-icons/react"

import { CAREER_SNAPSHOT } from "@/lib/content"
import { cn } from "@/lib/utils"

const OPACITY_LADDER = [1, 0.72, 0.5, 0.34, 0.24]

const TOTAL_UNITS = CAREER_SNAPSHOT.rows.reduce(
  (acc, row) => acc + row.months,
  0
)

const ROWS = CAREER_SNAPSHOT.rows.map((row, index) => ({
  ...row,
  share: row.months / TOTAL_UNITS,
  opacity: OPACITY_LADDER[index] ?? OPACITY_LADDER.at(-1)!,
}))

type Props = {
  className?: string
}

export function CareerSnapshot({ className }: Props): React.ReactElement {
  const [collapsed, setCollapsed] = React.useState(false)
  const prefersReducedMotion = useReducedMotion()

  const fadeTransition: Transition = prefersReducedMotion
    ? { duration: 0 }
    : {
        duration: 0.18,
        ease: "easeOut",
      }

  const fade = {
    initial: prefersReducedMotion ? false : { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
    transition: fadeTransition,
  }

  return (
    <AnimatePresence initial={false} mode="wait">
      {collapsed ? (
        <motion.button
          key="pill"
          type="button"
          onClick={() => setCollapsed(false)}
          aria-expanded={false}
          aria-label="Show experience summary"
          {...fade}
          className={cn(
            "caption-uppercase inline-flex items-center gap-2 rounded-full border border-overlay-cream/15 bg-overlay-ink/55 px-3.5 py-2 text-overlay-cream/85 shadow-sm backdrop-blur-[10px] transition-colors hover:text-overlay-cream focus-visible:ring-2 focus-visible:ring-overlay-cream/45 focus-visible:outline-none",
            className
          )}
        >
          <BriefcaseIcon
            size={14}
            weight="regular"
            className="shrink-0 text-overlay-cream/60"
            aria-hidden
          />

          <span className="truncate">Experience</span>

          <span className="font-mono text-[10px] tracking-[0.04em] text-overlay-cream/55">
            {CAREER_SNAPSHOT.periodLabel}
          </span>
        </motion.button>
      ) : (
        <motion.aside
          key="panel"
          aria-label="Engineering experience summary"
          {...fade}
          className={cn(
            "w-[288px] overflow-hidden rounded-xl border border-overlay-cream/15 bg-overlay-ink/55 p-5 text-overlay-cream shadow-sm backdrop-blur-[10px]",
            className
          )}
        >
          <div className="flex min-w-0 items-center justify-between gap-3 whitespace-nowrap">
            <button
              type="button"
              onClick={() => setCollapsed(true)}
              aria-label="Hide experience summary"
              className="caption-uppercase inline-flex min-w-0 items-center gap-2 rounded-full text-overlay-cream/85 transition-colors hover:text-overlay-cream focus-visible:ring-2 focus-visible:ring-overlay-cream/45 focus-visible:outline-none"
            >
              <BriefcaseIcon
                size={14}
                weight="regular"
                className="shrink-0 text-overlay-cream/60"
                aria-hidden
              />

              <span className="truncate">Experience</span>

              <span className="text-overlay-cream/70">
                · {CAREER_SNAPSHOT.periodLabel}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setCollapsed(true)}
              aria-label="Hide experience summary"
              className="-mr-1 inline-flex size-6 shrink-0 items-center justify-center rounded-full text-overlay-cream/55 transition-colors hover:bg-overlay-cream/10 hover:text-overlay-cream focus-visible:ring-2 focus-visible:ring-overlay-cream/45 focus-visible:outline-none"
            >
              <XIcon size={13} weight="bold" />
            </button>
          </div>

          <div>
            <div className="mt-4 border-t border-overlay-cream/12 pt-4">
              <div className="flex items-baseline gap-2">
                <p className="text-[30px] leading-none tracking-[-0.025em]">
                  {CAREER_SNAPSHOT.headlineValue}
                </p>
                <p className="text-[12px] text-overlay-cream/60">
                  {CAREER_SNAPSHOT.headlineUnit}
                </p>
              </div>

              <div
                role="img"
                aria-label="Timeline breakdown across roles and milestones"
                className="mt-3 flex h-[6px] gap-[2px]"
              >
                {ROWS.map((row) => (
                  <div
                    key={`${row.label}-${row.tag}`}
                    style={{
                      width: `${row.share * 100}%`,
                      opacity: row.opacity,
                    }}
                    className="h-full min-w-[3px] rounded-[1px] bg-overlay-cream"
                  />
                ))}
              </div>
            </div>

            <ol className="mt-4 space-y-2.5">
              {ROWS.map((row, index) => (
                <li
                  key={`${row.label}-${row.tag}`}
                  className="flex items-baseline justify-between gap-3 text-[13px]"
                >
                  <div className="flex min-w-0 items-baseline gap-2">
                    <span
                      style={{ opacity: row.opacity }}
                      className="size-1.5 shrink-0 self-center rounded-full bg-overlay-cream"
                      aria-hidden
                    />

                    <span
                      className={cn(
                        "truncate",
                        index === 0
                          ? "text-overlay-cream"
                          : "text-overlay-cream/85"
                      )}
                    >
                      {row.label}
                    </span>

                    <span className="shrink-0 font-mono text-[10px] tracking-[0.04em] text-overlay-cream/40">
                      {row.tag}
                    </span>
                  </div>

                  <div className="shrink-0 font-mono tabular-nums">
                    <span
                      className={cn(
                        "text-[12px]",
                        index === 0
                          ? "text-overlay-cream"
                          : "text-overlay-cream/70"
                      )}
                    >
                      {row.detail}
                    </span>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-4 flex items-center justify-between gap-3 border-t border-overlay-cream/12 pt-3">
              <p className="font-mono text-[11px] tracking-[0.04em] text-overlay-cream/55">
                {CAREER_SNAPSHOT.footerLabel}
              </p>

              <Link
                href={CAREER_SNAPSHOT.footerHref}
                className="inline-flex shrink-0 items-center gap-1 text-[12px] text-overlay-cream/85 transition-colors hover:text-overlay-cream focus-visible:ring-2 focus-visible:ring-overlay-cream/45 focus-visible:outline-none"
              >
                {CAREER_SNAPSHOT.footerLinkLabel}
                <ArrowUpRightIcon size={12} weight="bold" />
              </Link>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
