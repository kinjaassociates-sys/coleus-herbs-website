import StarInput from './StarInput'

export interface AggregateData {
  total: number
  average: number
  distribution: { stars: number; count: number }[]
}

interface Props {
  data: AggregateData
  product?: string
}

// Live, computed from the approved reviews actually in the database — never a
// hard-coded or fabricated number. When total is 0 the panel is hidden by
// the parent so we never show a fake 0.0 rating.
export default function ReviewDistribution({ data, product }: Props) {
  const max = Math.max(1, ...data.distribution.map((d) => d.count))

  return (
    <div className="w-full">
      <div className="flex items-center gap-4">
        <div className="text-center">
          <div className="text-4xl md:text-5xl font-bold text-gray-900 leading-none">
            {data.average.toFixed(1)}
          </div>
          <div className="mt-2">
            <StarInput value={Math.round(data.average)} readOnly size={18} />
          </div>
          <div className="mt-1 text-xs text-gray-500">
            Based on {data.total} {data.total === 1 ? 'review' : 'reviews'}
            {product ? ` · ${product}` : ''}
          </div>
        </div>

        <div className="flex-1 space-y-1.5">
          {data.distribution.map((d) => (
            <div key={d.stars} className="flex items-center gap-2 text-xs">
              <span className="w-3 text-gray-500">{d.stars}</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#f59e0b" aria-hidden="true">
                <path d="M12 2.5l2.95 5.98 6.6.96-4.78 4.66 1.13 6.57L12 17.52l-5.9 3.1 1.13-6.57L2.45 9.44l6.6-.96L12 2.5z" />
              </svg>
              <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-amber-400 rounded-full transition-all duration-500"
                  style={{ width: `${(d.count / max) * 100}%` }}
                />
              </div>
              <span className="w-6 text-right text-gray-400 tabular-nums">{d.count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
