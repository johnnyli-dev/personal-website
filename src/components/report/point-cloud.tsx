"use client"

import { useEffect, useRef } from "react"

type Vec3 = [number, number, number]
export type Shape = "torus" | "trefoil" | "lorenz" | "mobius" | "klein" | "sphere"

const COUNT = 240

function normalize(points: Vec3[]): Vec3[] {
  const c = [0, 1, 2].map((k) => points.reduce((s, p) => s + p[k], 0) / points.length)
  const r = Math.max(...points.map((p) => Math.hypot(p[0] - c[0], p[1] - c[1], p[2] - c[2])))
  return points.map((p) => [(p[0] - c[0]) / r, (p[1] - c[1]) / r, (p[2] - c[2]) / r])
}

const SHAPES: Record<Shape, () => Vec3[]> = {
  torus: () =>
    Array.from({ length: COUNT }, (_, i) => {
      // Golden-angle lattice on the torus keeps the sampling even.
      const u = (i / COUNT) * Math.PI * 2
      const v = (i * 2.399963) % (Math.PI * 2)
      const R = 1, r = 0.42
      return [(R + r * Math.cos(v)) * Math.cos(u), r * Math.sin(v), (R + r * Math.cos(v)) * Math.sin(u)]
    }),
  trefoil: () =>
    Array.from({ length: COUNT }, (_, i) => {
      const t = (i / COUNT) * Math.PI * 2
      const a = i * 2.399963
      const tube = 0.28
      return [
        Math.sin(t) + 2 * Math.sin(2 * t) + tube * Math.cos(a),
        Math.cos(t) - 2 * Math.cos(2 * t) + tube * Math.sin(a),
        -Math.sin(3 * t) + tube * Math.cos(a + 1),
      ]
    }),
  mobius: () =>
    Array.from({ length: COUNT }, (_, i) => {
      const u = (i / COUNT) * Math.PI * 2
      const v = (((i * 0.618034) % 1) - 0.5) * 0.9
      return [(1 + v * Math.cos(u / 2)) * Math.cos(u), v * Math.sin(u / 2), (1 + v * Math.cos(u / 2)) * Math.sin(u)]
    }),
  // Figure-8 immersion of the Klein bottle in R^3.
  klein: () =>
    Array.from({ length: COUNT }, (_, i) => {
      const u = (i / COUNT) * Math.PI * 2
      const v = (i * 2.399963) % (Math.PI * 2)
      const r = 1.6 + Math.cos(u / 2) * Math.sin(v) - Math.sin(u / 2) * Math.sin(2 * v)
      return [r * Math.cos(u), Math.sin(u / 2) * Math.sin(v) + Math.cos(u / 2) * Math.sin(2 * v), r * Math.sin(u)]
    }),
  // Fibonacci lattice: near-uniform points on S^2.
  sphere: () =>
    Array.from({ length: COUNT }, (_, i) => {
      const y = 1 - (2 * (i + 0.5)) / COUNT
      const r = Math.sqrt(1 - y * y)
      const phi = i * 2.399963
      return [r * Math.cos(phi), y, r * Math.sin(phi)]
    }),
  lorenz: () => {
    const sigma = 10, rho = 28, beta = 8 / 3, dt = 0.005
    let [x, y, z] = [1, 1, 1]
    const points: Vec3[] = []
    for (let step = 0; points.length < COUNT; step++) {
      const dx = sigma * (y - x), dy = x * (rho - z) - y, dz = x * y - beta * z
      x += dx * dt
      y += dy * dt
      z += dz * dt
      if (step > 1000 && step % 6 === 0) points.push([x, z - 25, y * 0.5])
    }
    return points
  },
}

// Each point links to its nearest neighbours, like the reference's constellations.
function neighbours(points: Vec3[], k: number): [number, number][] {
  const pairs: [number, number][] = []
  points.forEach((p, i) => {
    points
      .map((q, j) => [j, (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2] as const)
      .filter(([j]) => j !== i)
      .sort((a, b) => a[1] - b[1])
      .slice(0, k)
      .forEach(([j]) => i < j && pairs.push([i, j]))
  })
  return pairs
}

export function PointCloud({
  shape,
  tone,
  size = 180,
  caption,
}: {
  shape: Shape
  tone: "light" | "dark"
  size?: number
  caption: string
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return

    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const target = normalize(SHAPES[shape]())
    const scatter: Vec3[] = target.map(() => [
      (Math.random() - 0.5) * 3.2,
      (Math.random() - 0.5) * 3.2,
      (Math.random() - 0.5) * 3.2,
    ])
    // The attractor is a single trajectory, so link its points in time order.
    const links: [number, number][] =
      shape === "lorenz" ? target.slice(1).map((_, i) => [i, i + 1]) : neighbours(target, 2)
    const rgb = tone === "dark" ? "244, 243, 239" : "27, 21, 19"

    const dpr = window.devicePixelRatio || 1
    canvas.width = size * dpr
    canvas.height = size * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    let frame = 0
    let assembleStart: number | null = media.matches ? -Infinity : null
    let hovered = false
    let angle = 0.6
    let last = performance.now()

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && assembleStart === null) assembleStart = performance.now()
    })
    observer.observe(canvas)

    const loop = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000)
      last = now
      frame = requestAnimationFrame(loop)
      if (!media.matches) angle += dt * (hovered ? 1.1 : 0.3)

      const raw = assembleStart === null ? 0 : Math.min(1, (now - assembleStart) / 1800)
      const p = 1 - Math.pow(1 - raw, 3)
      // The Lorenz attractor is flat-ish, so it sways rather than spins to keep its lobes in view.
      const yaw = shape === "lorenz" ? 0.45 * Math.sin(angle) : angle
      const cy = Math.cos(yaw), sy = Math.sin(yaw)
      const cx = Math.cos(0.45), sx = Math.sin(0.45)
      const s = size * 0.4

      const projected = target.map((q, i) => {
        const a = scatter[i]
        const x0 = a[0] + (q[0] - a[0]) * p, y0 = a[1] + (q[1] - a[1]) * p, z0 = a[2] + (q[2] - a[2]) * p
        const x1 = x0 * cy + z0 * sy, z1 = -x0 * sy + z0 * cy
        const y2 = y0 * cx - z1 * sx, z2 = y0 * sx + z1 * cx
        return { x: size / 2 + x1 * s, y: size / 2 + y2 * s, z: z2 }
      })

      ctx.clearRect(0, 0, size, size)
      ctx.lineWidth = 0.6
      ctx.strokeStyle = `rgba(${rgb}, ${0.28 * p})`
      ctx.beginPath()
      for (const [i, j] of links) {
        ctx.moveTo(projected[i].x, projected[i].y)
        ctx.lineTo(projected[j].x, projected[j].y)
      }
      ctx.stroke()
      for (const pt of projected) {
        ctx.fillStyle = `rgba(${rgb}, ${0.35 + 0.5 * ((pt.z + 1) / 2)})`
        ctx.beginPath()
        ctx.arc(pt.x, pt.y, 1 + 0.6 * ((pt.z + 1) / 2), 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const enter = () => (hovered = true)
    const leave = () => (hovered = false)
    canvas.addEventListener("pointerenter", enter)
    canvas.addEventListener("pointerleave", leave)
    frame = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      canvas.removeEventListener("pointerenter", enter)
      canvas.removeEventListener("pointerleave", leave)
    }
  }, [shape, tone, size])

  return (
    <figure className="flex flex-col items-center gap-2 shrink-0">
      <canvas ref={canvasRef} aria-hidden="true" style={{ width: size, height: size }} />
      <figcaption
        className={`font-mono text-[11px] ${tone === "dark" ? "text-[rgba(244,243,239,0.55)]" : "text-muted-foreground"}`}
      >
        {caption}
      </figcaption>
    </figure>
  )
}
