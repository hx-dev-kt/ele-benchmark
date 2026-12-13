import type { Coin, Visual } from '../data/types'

const COIN_STYLE: Record<Coin, { radius: number; fill: string; stroke: string }> = {
  penny: { radius: 19, fill: '#d99a6c', stroke: '#a8673b' },
  nickel: { radius: 21, fill: '#d6dad8', stroke: '#9aa19d' },
  dime: { radius: 17, fill: '#e4e7e5', stroke: '#a3aaa6' },
  quarter: { radius: 25, fill: '#dfe2e0', stroke: '#9aa19d' },
}

function Clock({ hour, minute }: { hour: number; minute: number }) {
  const hourAngle = ((hour % 12) + minute / 60) * 30
  const minuteAngle = minute * 6
  const point = (angle: number, length: number) => {
    const radians = ((angle - 90) * Math.PI) / 180
    return { x: 100 + length * Math.cos(radians), y: 100 + length * Math.sin(radians) }
  }
  const hourEnd = point(hourAngle, 45)
  const minuteEnd = point(minuteAngle, 68)
  return (
    <svg viewBox="0 0 200 200" className="visual-clock" role="img" aria-label="Analog clock">
      <circle cx="100" cy="100" r="92" fill="#fff" stroke="#2b4a3f" strokeWidth="5" />
      {Array.from({ length: 60 }, (_, i) => {
        const outer = point(i * 6, 86)
        const inner = point(i * 6, i % 5 === 0 ? 77 : 82)
        return <line key={i} x1={inner.x} y1={inner.y} x2={outer.x} y2={outer.y} stroke="#8aa197" strokeWidth={i % 5 === 0 ? 2.5 : 1} />
      })}
      {Array.from({ length: 12 }, (_, i) => {
        const { x, y } = point((i + 1) * 30, 64)
        return (
          <text key={i} x={x} y={y} textAnchor="middle" dominantBaseline="central" className="clock-number">
            {i + 1}
          </text>
        )
      })}
      <line x1="100" y1="100" x2={hourEnd.x} y2={hourEnd.y} stroke="#1f3d33" strokeWidth="7" strokeLinecap="round" />
      <line x1="100" y1="100" x2={minuteEnd.x} y2={minuteEnd.y} stroke="#2f8a69" strokeWidth="4" strokeLinecap="round" />
      <circle cx="100" cy="100" r="6" fill="#1f3d33" />
    </svg>
  )
}

function FractionBar({ parts, shaded }: { parts: number; shaded: number }) {
  const width = 300
  const partWidth = width / parts
  return (
    <svg viewBox={`0 0 ${width + 4} 74`} className="visual-fraction" role="img" aria-label={`A bar cut into ${parts} equal parts`}>
      {Array.from({ length: parts }, (_, i) => (
        <rect key={i} x={2 + i * partWidth} y="2" width={partWidth} height="70" fill={i < shaded ? '#7cbf95' : '#fff'} stroke="#2b4a3f" strokeWidth="2.5" />
      ))}
    </svg>
  )
}

function DotArray({ rows, columns, squares }: { rows: number; columns: number; squares?: boolean }) {
  const size = 34
  return (
    <svg viewBox={`0 0 ${columns * size + 4} ${rows * size + 4}`} className="visual-array" role="img" aria-label={squares ? 'A rug made of square units' : 'An array of dots'}>
      {Array.from({ length: rows }, (_, r) =>
        Array.from({ length: columns }, (_, c) =>
          squares ? (
            <rect key={`${r}-${c}`} x={2 + c * size} y={2 + r * size} width={size} height={size} fill="#e9f4e6" stroke="#2b4a3f" strokeWidth="2" />
          ) : (
            <circle key={`${r}-${c}`} cx={2 + c * size + size / 2} cy={2 + r * size + size / 2} r="11" fill="#e6a855" />
          ),
        ),
      )}
    </svg>
  )
}

function BarGraph({ title, labels, values, step }: { title: string; labels: string[]; values: number[]; step: number }) {
  const max = Math.ceil(Math.max(...values) / step) * step + step
  const chartHeight = 180
  const left = 36
  const barArea = 300
  const slot = barArea / labels.length
  const ticks = Array.from({ length: max / step + 1 }, (_, i) => i * step)
  const y = (value: number) => 10 + chartHeight - (value / max) * chartHeight
  return (
    <figure className="visual-graph">
      <figcaption>{title}</figcaption>
      <svg viewBox={`0 0 ${left + barArea + 10} ${chartHeight + 44}`} role="img" aria-label={`Bar graph titled ${title}`}>
        {ticks.map((tick) => (
          <g key={tick}>
            <line x1={left} x2={left + barArea} y1={y(tick)} y2={y(tick)} stroke="#e1e8e3" />
            <text x={left - 8} y={y(tick)} textAnchor="end" dominantBaseline="central" className="graph-tick">
              {tick}
            </text>
          </g>
        ))}
        {values.map((value, i) => (
          <rect key={labels[i]} x={left + i * slot + slot * 0.22} y={y(value)} width={slot * 0.56} height={y(0) - y(value)} fill="#6fae86" rx="3" />
        ))}
        <line x1={left} x2={left + barArea} y1={y(0)} y2={y(0)} stroke="#2b4a3f" strokeWidth="2" />
        {labels.map((label, i) => (
          <text key={label} x={left + i * slot + slot / 2} y={y(0) + 20} textAnchor="middle" className="graph-label">
            {label}
          </text>
        ))}
      </svg>
    </figure>
  )
}

function Coins({ coins }: { coins: Coin[] }) {
  return (
    <div className="visual-coins" role="img" aria-label={coins.join(', ')}>
      {coins.map((coin, i) => {
        const style = COIN_STYLE[coin]
        const size = style.radius * 2 + 6
        const center = size / 2
        return (
          <svg key={i} viewBox={`0 0 ${size} ${size}`} width={size} height={size} className="coin">
            <circle cx={center} cy={center} r={style.radius} fill={style.fill} stroke={style.stroke} strokeWidth="2.5" />
            <circle cx={center} cy={center} r={style.radius - 4} fill="none" stroke={style.stroke} strokeWidth="1" strokeDasharray="2 2" />
            <text x={center} y={center} textAnchor="middle" dominantBaseline="central" className="coin-label">
              {coin}
            </text>
          </svg>
        )
      })}
    </div>
  )
}

function NumberLine({ start, end, intervals, labeled, point, fractions }: Extract<Visual, { kind: 'numberLine' }>) {
  const left = 24
  const width = 352
  const x = (i: number) => left + (i / intervals) * width
  const label = (i: number) => {
    if (!fractions) return String(start + ((end - start) * i) / intervals).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
    const perWhole = intervals / (end - start)
    return String(start + i / perWhole)
  }
  return (
    <svg viewBox="0 0 400 90" className="visual-numberline" role="img" aria-label={`Number line from ${label(0)} to ${label(intervals)} with point P`}>
      <line x1={left - 14} x2={left + width + 14} y1="40" y2="40" stroke="#2b4a3f" strokeWidth="2.5" />
      <path d={`M${left - 14} 40 l8 -6 v12 z M${left + width + 14} 40 l-8 -6 v12 z`} fill="#2b4a3f" />
      {Array.from({ length: intervals + 1 }, (_, i) => (
        <g key={i}>
          <line x1={x(i)} x2={x(i)} y1="31" y2="49" stroke="#2b4a3f" strokeWidth="2" />
          {labeled.includes(i) && (
            <text x={x(i)} y="70" textAnchor="middle" className="graph-label">
              {label(i)}
            </text>
          )}
        </g>
      ))}
      <circle cx={x(point)} cy="40" r="7" fill="#e07a5f" />
      <text x={x(point)} y="18" textAnchor="middle" className="numberline-point">
        P
      </text>
    </svg>
  )
}

function DataTable({ headers, rows }: Extract<Visual, { kind: 'table' }>) {
  return (
    <table className="visual-table">
      <thead>
        <tr>
          <th scope="col">{headers[0]}</th>
          <th scope="col">{headers[1]}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i}>
            <td>{row[0]}</td>
            <td>{row[1]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function QuestionVisual({ visual }: { visual: Visual }) {
  switch (visual.kind) {
    case 'clock':
      return <Clock hour={visual.hour} minute={visual.minute} />
    case 'fraction':
      return <FractionBar parts={visual.parts} shaded={visual.shaded} />
    case 'array':
      return <DotArray rows={visual.rows} columns={visual.columns} squares={visual.squares} />
    case 'barGraph':
      return <BarGraph title={visual.title} labels={visual.labels} values={visual.values} step={visual.step} />
    case 'coins':
      return <Coins coins={visual.coins} />
    case 'numberLine':
      return <NumberLine {...visual} />
    case 'table':
      return <DataTable {...visual} />
  }
}
