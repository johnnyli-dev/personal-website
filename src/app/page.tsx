import Link from "next/link"
import { getAllPosts } from "@/lib/posts"
import { ScrollReveal } from "@/components/scroll-reveal"
import { RipsHero } from "@/components/report/rips-hero"
import { PointCloud } from "@/components/report/point-cloud"
import { Timeline, type Span } from "@/components/report/timeline"
import { NowList, NOW_UPDATED } from "@/components/report/now-list"
import { ArrowRight } from "lucide-react"

const SPANS: Span[] = [
  { label: "Airspace Technologies", start: [2024, 5], end: [2024, 8] },
  { label: "Scale AI", start: [2025, 6], end: [2025, 8] },
  { label: "Stanford SAIL", start: [2025, 7], end: "now" },
  { label: "Apple VPG", start: [2026, 5], end: [2026, 8] },
  { label: "Berkeley CED", start: [2026, 9], end: "now" },
]

const DARK = "bg-[var(--report-dark)] text-[var(--report-paper)]"
const SERIF = "font-[family-name:var(--font-serif)] tracking-tight"

function SectionHead({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <ScrollReveal>
      <h2 className={`${SERIF} text-5xl md:text-6xl leading-[1.02]`}>{title}</h2>
      {children}
    </ScrollReveal>
  )
}

function LinkRow({ links }: { links: { href: string; label: string }[] }) {
  return (
    <div className="mt-14 md:mt-20 pt-5 border-t border-current/20 flex flex-col gap-3 sm:flex-row sm:justify-between text-xs">
      {links.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          className="group inline-flex items-center gap-2 underline underline-offset-4 decoration-current/40 hover:decoration-current"
        >
          {label}
          <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      ))}
    </div>
  )
}

export default function HomePage() {
  const recentPosts = getAllPosts().slice(0, 3)

  return (
    <div className="-mt-16 -mb-20">
      {/* Hero, extended up under the fixed header */}
      <section className={`relative overflow-hidden min-h-svh pt-16 flex flex-col ${DARK}`}>
        <RipsHero />
        <div className="relative flex-1 flex flex-col items-center justify-center text-center px-6 py-24 pointer-events-none">
          <ScrollReveal delay={0}>
            <span className="inline-block border border-current/50 px-2.5 py-1 font-mono text-[11px]">
              AM + CS &apos;27
            </span>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className={`${SERIF} mt-6 text-7xl md:text-9xl leading-[0.9]`}>Jonathan Li</h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="mt-6 max-w-sm text-sm leading-relaxed opacity-80">
              Applied mathematics and computer science at UC Berkeley. Researching AI security at
              Stanford and fire evacuation at Berkeley.
            </p>
          </ScrollReveal>
        </div>
        <div className="relative px-6 md:px-10 pb-24 md:pb-10 max-w-xs pointer-events-none">
          <div className="w-3 h-px bg-current mb-4" />
          <p className="text-xs leading-relaxed opacity-80">
            Previously at Apple&apos;s Vision Products Group, Scale AI, and Airspace Technologies.
          </p>
        </div>
      </section>

      {/* Experience */}
      <section className={DARK}>
        <div className="max-w-[1100px] mx-auto px-6 md:px-10 py-16 md:py-24">
          <div className="flex flex-col-reverse gap-10 md:flex-row md:justify-between md:items-start">
            <SectionHead title="Where I've been." />
            <PointCloud shape="trefoil" tone="dark" caption="trefoil knot, 3₁" />
          </div>
          <div className="mt-12 md:mt-16">
            <p className="text-xs mb-5 opacity-80">2024 → 2027</p>
            <Timeline spans={SPANS} />
          </div>
          <LinkRow links={[{ href: "/background", label: "Full background" }]} />
        </div>
      </section>


      {/* Now */}
      <section className={DARK}>
        <div className="max-w-[1100px] mx-auto px-6 md:px-10 py-16 md:py-24">
          <div className="flex flex-col-reverse gap-10 md:flex-row md:justify-between md:items-start">
            <div className="flex-1 max-w-2xl">
              <SectionHead title="Now.">
                <p className="mt-4 font-mono text-xs opacity-60">Updated {NOW_UPDATED}</p>
              </SectionHead>
              <ScrollReveal delay={0.1} className="mt-10">
                <NowList />
              </ScrollReveal>
            </div>
            <PointCloud shape="torus" tone="dark" caption="T² ⊂ ℝ³" />
          </div>
          <LinkRow links={[{ href: "/projects", label: "Projects" }]} />
        </div>
      </section>


      {/* Notes */}
      {recentPosts.length > 0 && (
        <section className={DARK}>
          <div className="max-w-[1100px] mx-auto px-6 md:px-10 py-16 md:py-24">
            <div className="flex flex-col-reverse gap-10 md:flex-row md:justify-between md:items-start">
              <div className="flex-1 max-w-2xl">
                <SectionHead title="Notes, mostly on math." />
                <ScrollReveal delay={0.1} className="mt-10">
                  {recentPosts.map((post) => (
                    <Link
                      key={post.slug}
                      href={`/my-thoughts/${post.slug}`}
                      className="group flex items-baseline justify-between gap-6 py-4 border-b border-current/15 hover:border-current/40 transition-colors"
                    >
                      <span className="group-hover:opacity-70 transition-opacity">{post.title}</span>
                      <span className="font-mono text-xs opacity-60 shrink-0">{post.date}</span>
                    </Link>
                  ))}
                </ScrollReveal>
              </div>
              <PointCloud shape="lorenz" tone="dark" caption="Lorenz, ρ = 28" />
            </div>
            <LinkRow links={[{ href: "/my-thoughts", label: "All posts" }]} />
          </div>
        </section>
      )}

    </div>
  )
}
