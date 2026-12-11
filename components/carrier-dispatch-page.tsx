import type { ReactNode } from "react"
import Link from "next/link"
import { ArrowRight, Truck } from "lucide-react"

const routes = [
  { path: "/services", text: "Services" },
  { path: "/how-it-works", text: "How it works" },
  { path: "/why-choose-us", text: "Experience" },
  { path: "/blog", text: "Articles" },
  { path: "/contact", text: "Contact" },
]

export const carrierEmail = "solutions@dispatching.pro"
export const fitEmail = `mailto:${carrierEmail}?subject=${encodeURIComponent("U.S. owner-operator dispatch inquiry")}&body=${encodeURIComponent(
  "Hi, I’m interested in dispatch support.\n\nEquipment type and truck count:\nHome base (city/state):\nPreferred lanes:\nOperating authority status:\nWhat I need help with:\n\nThanks,\n",
)}`

export function carrierMetadata(path: string, title: string, description: string) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: "Dispatching.Pro", type: "website" as const },
    twitter: { card: "summary" as const, title, description },
  }
}

export function FitLink({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/contact"
      className={`inline-flex w-full items-center justify-center gap-2 rounded-lg bg-amber-300 px-5 py-3 font-bold text-slate-950 hover:bg-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300 sm:w-auto ${className}`}
    >
      Discuss dispatch for your truck <ArrowRight className="size-4" aria-hidden="true" />
    </Link>
  )
}

export function CarrierPage({
  path,
  eyebrow,
  title,
  summary,
  children,
  showHeroAction = true,
}: {
  path: string
  eyebrow: string
  title: string
  summary: string
  children: ReactNode
  showHeroAction?: boolean
}) {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:z-20 focus:bg-white focus:p-3 focus:text-slate-950">
        Skip to content
      </a>
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-4 px-5 py-5 sm:px-8">
          <Link href="/" aria-label="Dispatching.Pro home" className="inline-flex items-center gap-2 text-lg font-black">
            <Truck className="size-6 text-amber-300" aria-hidden="true" />
            <span>Dispatching<span className="text-amber-300">.Pro</span></span>
          </Link>
          <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm font-semibold">
            {routes.map(({ path: href, text }) => (
              <Link key={href} href={href} aria-current={path === href ? "page" : undefined} className={path === href ? "text-amber-300" : "text-slate-200 hover:text-amber-300"}>
                {text}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main id="content">
        <section className="mx-auto max-w-6xl px-5 pb-12 pt-14 sm:px-8 sm:pb-16 sm:pt-20">
          <div className="max-w-3xl border-l-4 border-amber-300 pl-5 sm:pl-8">
            <p className="mb-4 text-sm font-bold uppercase tracking-wider text-amber-300">{eyebrow}</p>
            <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-6xl">{title}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">{summary}</p>
            {showHeroAction && <div className="mt-7"><FitLink /></div>}
          </div>
        </section>
        <div className="border-y border-slate-200 bg-slate-50 text-slate-950">
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">{children}</div>
        </div>
      </main>
      <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-7 text-sm text-slate-300 sm:px-8">
        <Link href="/">Dispatching.Pro</Link>
        <a href={`mailto:${carrierEmail}`} className="underline underline-offset-4 hover:text-white">{carrierEmail}</a>
      </footer>
    </div>
  )
}

export function Points({ items }: { items: ReadonlyArray<readonly [string, string]> }) {
  return (
    <ul className="grid gap-4 md:grid-cols-3">
      {items.map(([title, body]) => (
        <li key={title} className="rounded-xl border border-slate-200 bg-white p-6">
          <h3 className="text-xl font-bold">{title}</h3>
          <p className="mt-2 leading-relaxed text-slate-700">{body}</p>
        </li>
      ))}
    </ul>
  )
}
