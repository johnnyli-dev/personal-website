import Link from "next/link"
import { getAllPosts } from "@/lib/posts"
import { ScrollReveal } from "@/components/scroll-reveal"
import { PageHeader } from "@/components/report/page-header"
import { ArrowRight } from "lucide-react"

export const metadata = {
  title: "My Thoughts | Jonathan Li",
  description: "Blog posts and thoughts by Jonathan Li",
}

export default function MyThoughtsPage() {
  const posts = getAllPosts()

  return (
    <div className="min-h-screen">
      <div className="max-w-[1000px] mx-auto px-6 py-16 md:py-24">
        <PageHeader
          eyebrow="Notes"
          title="My Thoughts"
          intro="A collection of writings on math, tech, research, and life."
          shape="sphere"
          caption="S², Fibonacci lattice"
        />

        <div className="border-t border-border">
          {posts.map((post, index) => (
            <ScrollReveal key={post.slug} delay={0.05 * (index + 1)}>
              <Link
                href={`/my-thoughts/${post.slug}`}
                className="group grid gap-2 md:grid-cols-[8rem_1fr_auto] md:gap-8 items-baseline py-7 border-b border-border hover:border-foreground/40 transition-colors"
              >
                <span className="font-mono text-xs text-muted-foreground">{post.date}</span>
                <h2 className="font-[family-name:var(--font-serif)] text-3xl leading-[1.05] tracking-tight text-foreground group-hover:opacity-70 transition-opacity text-balance">
                  {post.title}
                </h2>
                <ArrowRight className="hidden md:block w-4 h-4 text-muted-foreground group-hover:translate-x-0.5 group-hover:text-foreground transition-all" />
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  )
}
