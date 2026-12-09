'use client'

import React, { useLayoutEffect, useRef, useState } from 'react'

/** A numbered marker: which element inside the diagram it points at, and from which side. */
export type AnatomyMarker = { target: string; side: 'left' | 'right' | 'top' | 'bottom' }

type Placed = { n: number; bx: number; by: number; ax: number; ay: number }

const GAP = 56

/** Draws the children, then numbered markers with leader lines to the parts they name. */
export function AnatomyDiagram({ markers, height = 240, children }: { markers: AnatomyMarker[]; height?: number; children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null)
  const [placed, setPlaced] = useState<Placed[]>([])

  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    const measure = () => {
      const base = el.getBoundingClientRect()
      setPlaced(
        markers.flatMap((m, i) => {
          const t = el.querySelector(m.target)
          if (!t) {
            if (process.env.NODE_ENV !== 'production') console.error(`[docs] anatomy marker ${i + 1}: nothing matches ${m.target}`)
            return []
          }
          const r = t.getBoundingClientRect()
          const x = r.left - base.left, y = r.top - base.top, cx = x + r.width / 2, cy = y + r.height / 2
          const [ax, ay] = m.side === 'left' ? [x, cy] : m.side === 'right' ? [x + r.width, cy] : m.side === 'top' ? [cx, y] : [cx, y + r.height]
          const [bx, by] = m.side === 'left' ? [ax - GAP, ay] : m.side === 'right' ? [ax + GAP, ay] : m.side === 'top' ? [ax, ay - GAP + 16] : [ax, ay + GAP - 16]
          return [{ n: i + 1, bx, by, ax, ay }]
        }),
      )
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [markers])

  return (
    <div ref={box} className="relative flex items-center justify-center overflow-hidden rounded-lg border border-[#e4e4e7] bg-[#fafafa] dark:border-border dark:bg-muted" style={{ height }}>
      {children}
      <svg className="pointer-events-none absolute inset-0 h-full w-full text-[#161616] dark:text-foreground" aria-hidden>
        {placed.map((p) => (
          <g key={p.n}>
            <line x1={p.bx} y1={p.by} x2={p.ax} y2={p.ay} stroke="currentColor" strokeWidth={1} />
            <circle cx={p.ax} cy={p.ay} r={2.5} fill="currentColor" />
          </g>
        ))}
      </svg>
      {placed.map((p) => (
        <span
          key={p.n}
          className="absolute flex size-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#161616] text-[11px] font-semibold text-white dark:bg-foreground dark:text-background"
          style={{ left: p.bx, top: p.by }}
          aria-hidden
        >
          {p.n}
        </span>
      ))}
    </div>
  )
}
