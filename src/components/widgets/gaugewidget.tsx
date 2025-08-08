'use client'

interface GaugeWidgetProps {
  title: string
  value: number
  min: number
  max: number
  color: string
}

export default function GaugeWidget({
  title,
  value,
  min = 0,
  max = 100,
  color = '#3b82f6'
}: GaugeWidgetProps) {
  const percentage = Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100))
  const circumference = 2 * Math.PI * 45 // radius = 45
  const strokeDasharray = circumference
  const strokeDashoffset = circumference - (percentage / 100) * circumference

  return (
    <div className="flex flex-col items-center justify-center h-full">
      <h3 className="text-sm font-medium text-slate-700 mb-2 text-center">
        {title}
      </h3>

      <div className="relative">
        <svg width="100" height="100" className="transform -rotate-90">
          {/* Background circle */}
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke="#e2e8f0"
            strokeWidth="8"
            fill="transparent"
          />
          {/* Progress circle */}
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke={color}
            strokeWidth="8"
            fill="transparent"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-300 ease-out"
          />
        </svg>

        {/* Center value */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-lg font-bold text-slate-800">
            {Math.round(value)}
          </span>
          <span className="text-xs text-slate-500">
            {min}-{max}
          </span>
        </div>
      </div>
    </div>
  )
}
