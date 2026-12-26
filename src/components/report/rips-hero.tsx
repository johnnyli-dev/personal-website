"use client"

import { useEffect, useRef } from "react"

// A Vietoris–Rips complex on drifting points: an edge joins any two points within ε,
// and a triangle fills in whenever all three of its edges exist. β₀ (the number of
// connected components) is tracked live with union-find. The cursor's x position sweeps ε.

const PAPER = "244, 243, 239"

function find(parent: Int32Array, i: number): number {
  while (parent[i] !== i) {
    parent[i] = parent[parent[i]]
    i = parent[i]
  }
  return i
}

export function RipsHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    const host = canvas?.parentElement
    if (!canvas || !ctx || !host) return

    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    let w = 0, h = 0
    let xs = new Float32Array(0), ys = new Float32Array(0)
    let vx = new Float32Array(0), vy = new Float32Array(0)
    let mouseX: number | null = null
    let visible = true
    let frame = 0
    let t = 0
    let last = performance.now()
    let lastLabel = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = window.devicePixelRatio || 1
      w = rect.width
      h = rect.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.max(40, Math.min(140, Math.round((w * h) / 9000)))
      xs = Float32Array.from({ length: n }, () => Math.random() * w)
      ys = Float32Array.from({ length: n }, () => Math.random() * h)
      vx = Float32Array.from({ length: n }, () => (Math.random() - 0.5) * 14)
      vy = Float32Array.from({ length: n }, () => (Math.random() - 0.5) * 14)
    }

    const loop = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000)
      last = now
      frame = requestAnimationFrame(loop)
      if (!visible || !w) return
      if (!media.matches) t += dt

      const n = xs.length
      if (!media.matches) {
        for (let i = 0; i < n; i++) {
          xs[i] = (xs[i] + vx[i] * dt + w) % w
          ys[i] = (ys[i] + vy[i] * dt + h) % h
        }
      }

      // ε is measured in units of the mean point spacing, so density reads the same on any screen.
      const scale = Math.sqrt((w * h) / n)
      const eps =
        mouseX !== null
          ? scale * (0.4 + 1.6 * Math.min(1, Math.max(0, mouseX / w)))
          : scale * (1.05 + 0.3 * Math.sin(t * 0.25))
      const eps2 = eps * eps

      const adj = new Uint8Array(n * n)
      const parent = Int32Array.from({ length: n }, (_, i) => i)
      const edges: [number, number, number][] = []
      for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
          const dx = xs[i] - xs[j], dy = ys[i] - ys[j]
          const d2 = dx * dx + dy * dy
          if (d2 < eps2) {
            adj[i * n + j] = adj[j * n + i] = 1
            edges.push([i, j, Math.sqrt(d2)])
            parent[find(parent, i)] = find(parent, j)
          }
        }
      }

      ctx.clearRect(0, 0, w, h)

      // Fade the complex out behind the centred title.
      const fade = (x: number, y: number) => {
        const d = Math.hypot((x - w / 2) / (w * 0.32), (y - h / 2) / (h * 0.3))
        return Math.min(1, Math.max(0.12, (d - 0.55) / 0.6))
      }

      // 2-simplices.
      for (const [i, j] of edges) {
        for (let k = j + 1; k < n; k++) {
          if (adj[i * n + k] && adj[j * n + k]) {
            ctx.fillStyle = `rgba(${PAPER}, ${0.022 * fade((xs[i] + xs[j] + xs[k]) / 3, (ys[i] + ys[j] + ys[k]) / 3)})`
            ctx.beginPath()
            ctx.moveTo(xs[i], ys[i])
            ctx.lineTo(xs[j], ys[j])
            ctx.lineTo(xs[k], ys[k])
            ctx.fill()
          }
        }
      }

      // 1-simplices, fading with length.
      ctx.lineWidth = 0.75
      for (const [i, j, d] of edges) {
        const f = fade((xs[i] + xs[j]) / 2, (ys[i] + ys[j]) / 2)
        ctx.strokeStyle = `rgba(${PAPER}, ${(0.05 + 0.22 * (1 - d / eps)) * f})`
        ctx.beginPath()
        ctx.moveTo(xs[i], ys[i])
        ctx.lineTo(xs[j], ys[j])
        ctx.stroke()
      }

      // 0-simplices.
      for (let i = 0; i < n; i++) {
        ctx.fillStyle = `rgba(${PAPER}, ${0.7 * fade(xs[i], ys[i])})`
        ctx.beginPath()
        ctx.arc(xs[i], ys[i], 1.4, 0, Math.PI * 2)
        ctx.fill()
      }

      if (labelRef.current && now - lastLabel > 120) {
        lastLabel = now
        let components = 0
        for (let i = 0; i < n; i++) if (find(parent, i) === i) components++
        labelRef.current.textContent = `ε = ${(eps / scale).toFixed(2)}δ · β₀ = ${components}`
      }
    }

    const onMove = (e: PointerEvent) => (mouseX = e.clientX - host.getBoundingClientRect().left)
    const onLeave = () => (mouseX = null)

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)
    const visibilityObserver = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting))
    visibilityObserver.observe(canvas)
    host.addEventListener("pointermove", onMove)
    host.addEventListener("pointerleave", onLeave)
    resize()
    frame = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
      host.removeEventListener("pointermove", onMove)
      host.removeEventListener("pointerleave", onLeave)
    }
  }, [])

  return (
    <>
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 w-full h-full" />
      <div className="absolute bottom-6 right-6 md:bottom-10 md:right-10 text-right font-mono text-[11px] leading-relaxed text-[rgba(244,243,239,0.55)]">
        <div>Vietoris–Rips complex</div>
        <span ref={labelRef}>ε = 1.05δ · β₀ = —</span>
      </div>
    </>
  )
}
