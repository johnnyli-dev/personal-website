"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/background", label: "Background" },
  { href: "/projects", label: "Projects" },
  { href: "/my-thoughts", label: "My Thoughts" },
]

// Shared easing for the bar → pill transition.
const MORPH = "duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"

export function Navigation() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(href))

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      {/* Full-width bar at the top of the page; a floating pill once scrolled. */}
      <div
        className={cn(
          "pointer-events-auto mx-auto bg-[var(--report-dark)] text-[var(--report-paper)] transition-[max-width,margin,border-radius,padding,box-shadow]",
          MORPH,
          scrolled
            ? "mt-3 max-w-[min(40rem,calc(100vw-1.5rem))] rounded-full px-5 shadow-lg shadow-black/25 ring-1 ring-[var(--report-paper)]/15"
            : "mt-0 max-w-[100vw] rounded-none px-6 ring-0 ring-transparent"
        )}
      >
        <nav
          className={cn(
            "mx-auto flex items-center justify-between transition-[height,max-width]",
            MORPH,
            scrolled ? "h-12 max-w-full" : "h-16 max-w-[1000px]"
          )}
        >
          <Link
            href="/"
            className={cn(
              "font-medium tracking-tight hover:opacity-70 transition-all whitespace-nowrap",
              MORPH,
              scrolled ? "text-base" : "text-lg"
            )}
          >
            Jonathan Li
          </Link>

          {/* Desktop nav */}
          <ul className={cn("hidden md:flex items-center transition-[gap]", MORPH, scrolled ? "gap-6" : "gap-8")}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "text-sm font-mono transition-all duration-200 relative py-1 whitespace-nowrap",
                    isActive(link.href)
                      ? "text-[var(--report-paper)]"
                      : "text-[var(--report-paper)]/60 hover:text-[var(--report-paper)]"
                  )}
                >
                  {link.label}
                  <span
                    className={cn(
                      "absolute bottom-0 left-0 right-0 h-px bg-[var(--report-paper)] transition-transform duration-200 origin-left",
                      isActive(link.href) ? "scale-x-100" : "scale-x-0"
                    )}
                  />
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile hamburger button */}
          <button
            className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.5"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            <span
              className={cn(
                "block w-5 h-px bg-[var(--report-paper)] transition-all duration-200 origin-center",
                mobileOpen && "translate-y-[3.5px] rotate-45"
              )}
            />
            <span
              className={cn(
                "block w-5 h-px bg-[var(--report-paper)] transition-all duration-200",
                mobileOpen && "opacity-0"
              )}
            />
            <span
              className={cn(
                "block w-5 h-px bg-[var(--report-paper)] transition-all duration-200 origin-center",
                mobileOpen && "-translate-y-[3.5px] -rotate-45"
              )}
            />
          </button>
        </nav>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div
          className={cn(
            "md:hidden pointer-events-auto mx-auto bg-[var(--report-dark)]/95 backdrop-blur-sm text-[var(--report-paper)]",
            scrolled
              ? "mt-2 max-w-[min(40rem,calc(100vw-1.5rem))] rounded-2xl"
              : "border-t border-[var(--report-paper)]/15"
          )}
        >
          <ul className="flex flex-col px-6 py-4 gap-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "text-sm font-mono transition-all duration-200 block py-1",
                    isActive(link.href)
                      ? "text-[var(--report-paper)]"
                      : "text-[var(--report-paper)]/60 hover:text-[var(--report-paper)]"
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
