"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowUpRightIcon } from "@phosphor-icons/react"

import { Button } from "@/components/ui/button"
import { Reveal, RevealGroup } from "@/components/reveal"
import { SectionHead, SectionShell } from "@/components/section-shell"
import { ABOUT_META } from "@/lib/content"
import contactCover from "@/public/assets/contact-cover-image.png"

export function Contact(): React.ReactElement {
  return (
    <div className="relative isolate overflow-hidden">
      {/* Shared editorial backdrop behind the About + Contact bands only */}
      <Image
        src={contactCover}
        alt=""
        aria-hidden
        placeholder="blur"
        sizes="100vw"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover object-[25%] opacity-20 sm:object-top-left sm:opacity-[0.4]"
      />
      {/* Cloudy fades: melt the image into the canvas at the top + bottom edges */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-canvas via-canvas/60 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-canvas via-canvas/60 to-transparent" />

      {/* About band */}
      <section id="about" aria-labelledby="about-h" className="py-20 sm:py-28">
        <SectionShell>
          <SectionHead
            numeral="06"
            label="About"
            aside="Who"
            titleId="about-h"
            title="About"
            hiddenTitle
          />
          <RevealGroup className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <Reveal as="blockquote" className="lg:col-span-8">
              <p className="max-w-[22ch] text-[clamp(1.5rem,2.6vw,2.125rem)] leading-[1.25] tracking-[-0.02em] text-ink">
                I&apos;m a developer who cares about both the{" "}
                <span className="text-ink">contract</span> and the{" "}
                <span className="text-ink">interface</span>: type-safe state and
                API synchronization underneath, fast responsive UI on top.
              </p>
            </Reveal>

            <Reveal as="dl" className="border-t border-hairline lg:col-span-4">
              {ABOUT_META.map(([k, v]) => (
                <div
                  key={k}
                  className="flex flex-col gap-1 border-b border-hairline py-4 font-mono text-[12.5px] min-[440px]:flex-row min-[440px]:items-baseline min-[440px]:justify-between min-[440px]:gap-4"
                >
                  <dt className="shrink-0 text-[11px] tracking-[0.08em] text-muted-ink uppercase">
                    {k}
                  </dt>
                  <dd className="text-ink min-[440px]:text-right">{v}</dd>
                </div>
              ))}
            </Reveal>
          </RevealGroup>
        </SectionShell>
      </section>

      {/* Contact band */}
      <section
        id="contact"
        aria-labelledby="contact-h"
        className="relative py-24 sm:py-32"
      >
        <SectionShell>
          {/* Two-column shell: empty left lets the portrait breathe,
              all text lives in the right column and is right-aligned. */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <RevealGroup className="lg:col-span-7 lg:col-start-6 lg:text-right">
              <Reveal
                as="span"
                className="eyebrow flex items-center gap-3 text-muted-ink uppercase lg:justify-end"
              >
                <span>07</span>
                <span className="text-ink">Contact</span>
              </Reveal>
              <Reveal
                as="h2"
                id="contact-h"
                className="mt-6 max-w-[18ch] text-[clamp(1.5rem,2.6vw,2.125rem)] leading-[1.25] tracking-[-0.02em] lg:ml-auto"
              >
                Looking for a frontend or full-stack engineer to ship reliable
                web products?
              </Reveal>
              <Reveal
                as="p"
                className="mt-5 max-w-[48ch] text-base text-body lg:ml-auto"
              >
                I&apos;m open to Software Engineer and Frontend / Full-Stack
                opportunities. Reach out by email, phone, or LinkedIn and
                I&apos;ll respond promptly.
              </Reveal>

              <Reveal className="mt-9 flex flex-col gap-3 sm:inline-flex sm:flex-row sm:flex-wrap lg:justify-end">
                <Button
                  asChild
                  className="h-11 rounded-md bg-primary px-5 text-sm font-medium text-on-primary hover:bg-primary-active"
                >
                  <Link href="mailto:rahulkumarpanda999@gmail.com">
                    Email me
                    <ArrowUpRightIcon size={14} weight="bold" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="h-11 rounded-md border-hairline-strong bg-surface-card px-5 text-sm font-medium text-ink hover:bg-canvas-soft"
                >
                  <Link
                    href="https://www.linkedin.com/in/rahul-kumar-panda-84586322b"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Connect on LinkedIn
                    <ArrowUpRightIcon size={14} weight="bold" />
                  </Link>
                </Button>
              </Reveal>
            </RevealGroup>
          </div>
        </SectionShell>
      </section>
    </div>
  )
}
