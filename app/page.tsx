import type { Metadata } from "next"

import { Approach } from "@/components/approach"
import { Capabilities } from "@/components/capabilities"
import { Contact } from "@/components/contact"
import { Experience } from "@/components/experience"
import { Hero } from "@/components/hero"
import { PracticeStrip } from "@/components/practice-strip"
import { SelectedWork } from "@/components/selected-work"
import { Stack } from "@/components/stack"
import { getLocation } from "@/lib/location"
import { getWeather } from "@/lib/weather"

const title = "Rahul Kumar Panda · Software Engineer & Full-Stack Developer"
const description =
  "Software Engineer and Full-Stack Developer building production web applications with Next.js, React.js, TypeScript, Redux Toolkit, RTK Query, and Node.js."

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Rahul Kumar Panda",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
}

export default async function Page(): Promise<React.ReactElement> {
  // Resolve the visitor's location, then their weather — both server-side, so
  // the hero receives ready-to-render, serializable props (no client fetching).
  const location = await getLocation()
  const weather = await getWeather(location)

  return (
    <main className="relative overflow-x-clip">
      <Hero location={location} weather={weather} />
      <PracticeStrip />
      <SelectedWork />
      <Experience />
      <Capabilities />
      <Approach />
      <Stack />
      <Contact />
    </main>
  )
}
