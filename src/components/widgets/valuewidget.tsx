'use client'

interface ValueWidgetProps {
  title: string
  value: number
  unit?: string
  color: string
}

export default function ValueWidget({
  title,
  value,
  unit = '',
  color = '#f59e0b'
}: ValueWidgetProps) {
  const formatValue = (val: number) => {
    if (Math.abs(val) >= 1000) {
      return (val / 1000).toFixed(1) + 'k'
    }
    return val.toFixed(1)
  }

  return (
    <div className="flex flex-col items-center justify-center h-full text-center">
      <h3 className="text-sm font-medium text-slate-700 mb-2">
        {title}
      </h3>

      <div className="flex items-baseline gap-1">
        <span
          className="text-3xl font-bold"
          style={{ color }}
        >
          {formatValue(value)}
        </span>
        {unit && (
          <span className="text-sm text-slate-500 font-medium">
            {unit}
          </span>
        )}
      </div>

      <div className="mt-2 w-full h-1 bg-slate-200 rounded-full overflow-hidden">
        <div
          className="h-full transition-all duration-300"
          style={{
            backgroundColor: color,
            width: `${Math.min(100, Math.abs(value))}%`
          }}
        />
      </div>
    </div>
  )
}
