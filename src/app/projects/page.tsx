import Link from "next/link"
import { getAllProjects } from "@/lib/projects"
import { ScrollReveal } from "@/components/scroll-reveal"
import { PageHeader } from "@/components/report/page-header"
import { ArrowRight, ExternalLink, Github } from "lucide-react"

export const metadata = {
  title: "Projects | Jonathan Li",
  description: "Projects and work by Jonathan Li",
}

export default function ProjectsPage() {
  const projects = getAllProjects()

  return (
    <div className="min-h-screen">
      <div className="max-w-[1000px] mx-auto px-6 py-16 md:py-24">
        <PageHeader
          eyebrow={`${projects.length} project${projects.length === 1 ? "" : "s"}`}
          title="Projects"
          intro="Things I've built, mostly where data, simulation, and people meet."
          shape="klein"
          caption="Klein bottle, figure-8"
        />

        <div className="border-t border-border">
          {projects.map((project, index) => (
            <ScrollReveal key={project.slug} delay={0.08 * (index + 1)}>
              <Link
                href={`/projects/${project.slug}`}
                className="group grid gap-4 md:grid-cols-[8rem_1fr_auto] md:gap-8 py-8 border-b border-border hover:border-foreground/40 transition-colors"
              >
                <span className="font-mono text-xs text-muted-foreground pt-2">{project.date}</span>

                <div>
                  <h2 className="font-[family-name:var(--font-serif)] text-3xl md:text-4xl leading-[1.05] tracking-tight text-foreground group-hover:opacity-70 transition-opacity text-balance">
                    {project.title}
                  </h2>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                  <p className="mt-4 font-mono text-[11px] text-muted-foreground">
                    {project.tags.join(" · ")}
                  </p>
                </div>

                <div className="flex items-center gap-3 md:pt-2 text-muted-foreground">
                  {project.github && <Github className="w-4 h-4" />}
                  {project.link && <ExternalLink className="w-4 h-4" />}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:text-foreground transition-all" />
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  )
}
