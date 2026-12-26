"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"

export interface Span {
  label: string
  start: [number, number]
  end: [number, number] | "now"
}

const AXIS_START = 2024
const AXIS_END = 2027.5

export function Timeline({ spans }: { spans: Span[] }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })
  const now = new Date()
  const toYear = ([y, m]: [number, number]) => y + (m - 1) / 12
  const pos = (y: number) => ((y - AXIS_START) / (AXIS_END - AXIS_START)) * 100

  return (
    <div ref={ref} className="space-y-2.5">
      {spans.map((span, i) => {
        const start = toYear(span.start)
        const end = span.end === "now" ? now.getFullYear() + now.getMonth() / 12 : toYear(span.end) + 1 / 12
        return (
          <div key={span.label} className="grid grid-cols-[7.5rem_1fr] md:grid-cols-[10rem_1fr] items-center gap-4">
            <span className="text-xs text-right opacity-70 truncate">{span.label}</span>
            <div className="relative h-px bg-current/15">
              <motion.div
                className="absolute -top-px h-[3px] bg-[var(--report-gold)]"
                style={{ left: `${pos(start)}%` }}
                initial={{ width: 0 }}
                animate={inView ? { width: `${pos(end) - pos(start)}%` } : { width: 0 }}
                transition={{ duration: 0.9, delay: 0.1 * i, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </div>
        )
      })}
      <div className="grid grid-cols-[7.5rem_1fr] md:grid-cols-[10rem_1fr] gap-4 pt-1">
        <span />
        <div className="relative h-4 font-mono text-[10px] opacity-50">
          {[2024, 2025, 2026, 2027].map((y) => (
            <span key={y} className="absolute -translate-x-1/2" style={{ left: `${pos(y)}%` }}>
              &apos;{String(y).slice(2)}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
