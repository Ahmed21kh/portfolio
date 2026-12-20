import { ArchitectureLayer } from '@/lib/data'

const W = 320
const H = 200
const NODE_H = 30
const GAP = 10
const LEFT = 16
const ROWS_TOP = 32
const ROW_STEP = 56

type Box = { x: number; y: number; w: number; text: string }

/**
 * Small layered diagram (16:10) for projects that have no public UI to screenshot.
 * Pure SVG in theme colours, so it stays sharp and follows the dark/light toggle.
 */
export default function ArchitectureDiagram({
  layers,
  title,
  className = '',
}: {
  layers: ArchitectureLayer[]
  title: string
  className?: string
}) {
  const inner = W - LEFT * 2
  const rows: Box[][] = layers.map((layer, r) => {
    const n = layer.nodes.length
    // a lone node sits centred instead of stretching edge to edge
    const w = n === 1 ? inner * 0.62 : (inner - GAP * (n - 1)) / n
    const start = n === 1 ? (W - w) / 2 : LEFT
    return layer.nodes.map((text, i) => ({
      x: start + i * (w + GAP),
      y: ROWS_TOP + r * ROW_STEP,
      w,
      text,
    }))
  })

  const label = `${title} architecture. ${layers.map((l) => `${l.label}: ${l.nodes.join(', ')}`).join('. ')}.`

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className={className}>
      {/* Connectors: every node to every node in the next layer, as elbows */}
      <g className="stroke-fg/25" fill="none" strokeWidth={1}>
        {rows.slice(0, -1).flatMap((row, r) =>
          row.flatMap((a) =>
            rows[r + 1].map((b) => {
              const ax = a.x + a.w / 2
              const bx = b.x + b.w / 2
              const y1 = a.y + NODE_H
              const mid = (y1 + b.y) / 2
              return <path key={`${r}-${a.text}-${b.text}`} d={`M${ax} ${y1}V${mid}H${bx}V${b.y}`} />
            })
          )
        )}
      </g>

      {rows.map((row, r) =>
        row.map((box) => {
          const isCore = r > 0 && r < rows.length - 1
          return (
            <g key={`${r}-${box.text}`}>
              <rect
                x={box.x}
                y={box.y}
                width={box.w}
                height={NODE_H}
                rx={6}
                strokeWidth={1}
                className={isCore ? 'fill-bg-card stroke-accent-blue/60' : 'fill-bg-card stroke-fg/20'}
              />
              <text
                x={box.x + box.w / 2}
                y={box.y + NODE_H / 2}
                dominantBaseline="central"
                textAnchor="middle"
                className="fill-text-primary font-body"
                fontSize={11}
                fontWeight={500}
              >
                {box.text}
              </text>
            </g>
          )
        })
      )}
    </svg>
  )
}
