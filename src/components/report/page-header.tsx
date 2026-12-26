import { ScrollReveal } from "@/components/scroll-reveal"
import { PointCloud, type Shape } from "./point-cloud"

// Section-style page header shared by the inner pages: mono eyebrow, serif title, ornament.
export function PageHeader({
  eyebrow,
  title,
  intro,
  shape,
  caption,
}: {
  eyebrow: string
  title: string
  intro?: string
  shape: Shape
  caption: string
}) {
  return (
    <div className="flex flex-col-reverse gap-10 md:flex-row md:justify-between md:items-start mb-16 md:mb-20">
      <ScrollReveal>
        <span className="inline-block border border-current/40 px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
          {eyebrow}
        </span>
        <h1 className="mt-6 font-[family-name:var(--font-serif)] tracking-tight text-6xl md:text-7xl leading-[0.95] text-foreground">
          {title}
        </h1>
        {intro && <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground">{intro}</p>}
      </ScrollReveal>
      <PointCloud shape={shape} tone="dark" size={160} caption={caption} />
    </div>
  )
}
