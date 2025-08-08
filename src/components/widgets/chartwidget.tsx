'use client'

import { useState, useEffect } from 'react'

interface ChartWidgetProps {
  title: string
  type: string
  color: string
}

export default function ChartWidget({
  title,
  type = 'line',
  color = '#ef4444'
}: ChartWidgetProps) {
  const [data, setData] = useState<number[]>([])
  const maxPoints = 20

  // Generate sample data
  useEffect(() => {
    const generateData = () => {
      setData(prev => {
        const newValue = Math.sin(Date.now() / 2000) * 50 + 50 + (Math.random() - 0.5) * 20
        const newData = [...prev, newValue].slice(-maxPoints)
        return newData
      })
    }

    generateData()
    const interval = setInterval(generateData, 1000)
    return () => clearInterval(interval)
  }, [])

  const generatePath = () => {
    if (data.length < 2) return ''

    const width = 240
    const height = 120
    const padding = 20

    const xStep = (width - padding * 2) / (maxPoints - 1)
    const yMax = Math.max(...data, 100)
    const yMin = Math.min(...data, 0)
    const yRange = yMax - yMin || 1

    let path = ''
    data.forEach((value, index) => {
      const x = padding + index * xStep
      const y = height - padding - ((value - yMin) / yRange) * (height - padding * 2)

      if (index === 0) {
        path += `M ${x} ${y}`
      } else {
        path += ` L ${x} ${y}`
      }
    })

    return path
  }

  const currentValue = data[data.length - 1] || 0

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-medium text-slate-700">
          {title}
        </h3>
        <span
          className="text-lg font-bold"
          style={{ color }}
        >
          {Math.round(currentValue)}
        </span>
      </div>

      <div className="flex-1 min-h-0">
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 240 120"
          className="border border-slate-200 rounded bg-slate-50"
        >
          {/* Grid lines */}
          <defs>
            <pattern id="grid" width="24" height="12" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 12" fill="none" stroke="#e2e8f0" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />

          {/* Chart line */}
          {data.length > 1 && (
            <path
              d={generatePath()}
              fill="none"
              stroke={color}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}

          {/* Data points */}
          {data.map((value, index) => {
            if (data.length < 2) return null

            const width = 240
            const height = 120
            const padding = 20
            const xStep = (width - padding * 2) / (maxPoints - 1)
            const yMax = Math.max(...data, 100)
            const yMin = Math.min(...data, 0)
            const yRange = yMax - yMin || 1

            const x = padding + index * xStep
            const y = height - padding - ((value - yMin) / yRange) * (height - padding * 2)

            return (
              <circle
                key={index}
                cx={x}
                cy={y}
                r="2"
                fill={color}
                className="opacity-60"
              />
            )
          })}
        </svg>
      </div>

      <div className="text-xs text-slate-500 mt-1 text-center">
        Real-time data • {data.length} points
      </div>
    </div>
  )
}
