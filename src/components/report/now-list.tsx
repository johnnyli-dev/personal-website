"use client"

import { useEffect, useState } from "react"

// Edit these to keep the section current.
export const NOW_UPDATED = "Dec 2026"
const NOW: { label: string; value: string }[] = [
  { label: "Building", value: "Fire evacuation simulation at Berkeley CED" },
  { label: "Researching", value: "AI security evals at Stanford SAIL" },
  { label: "Studying", value: "Computational math, abstract algebra" },
  { label: "Off the clock", value: "Volleyball, golf, new food spots" },
]

function berkeleyTime() {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Los_Angeles",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  }).format(new Date())
}

export function NowList() {
  const [time, setTime] = useState<string | null>(null)

  useEffect(() => {
    setTime(berkeleyTime())
    const id = setInterval(() => setTime(berkeleyTime()), 15_000)
    return () => clearInterval(id)
  }, [])

  const rows = [...NOW, { label: "Local time", value: `Berkeley, CA · ${time ?? "—"}` }]

  return (
    <dl>
      {rows.map(({ label, value }) => (
        <div
          key={label}
          className="grid grid-cols-[7rem_1fr] sm:grid-cols-[10rem_1fr] gap-4 py-4 border-b border-current/15 items-baseline"
        >
          <dt className="font-mono text-xs opacity-60">{label}</dt>
          <dd className="flex items-center gap-2.5">
            {label === "Local time" && (
              <span className="relative flex h-1.5 w-1.5 shrink-0">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[var(--report-gold)] opacity-60 animate-ping motion-reduce:animate-none" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--report-gold)]" />
              </span>
            )}
            {value}
          </dd>
        </div>
      ))}
    </dl>
  )
}
