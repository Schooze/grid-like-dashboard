'use client'

import { useState } from 'react'
import { Slider } from '@/components/ui/slider'

interface SliderWidgetProps {
  title: string
  value: number
  min: number
  max: number
  color: string
}

export default function SliderWidget({
  title,
  value = 50,
  min = 0,
  max = 100,
  color = '#8b5cf6'
}: SliderWidgetProps) {
  const [currentValue, setCurrentValue] = useState([value])

  return (
    <div className="flex flex-col justify-center h-full gap-4">
      <div className="text-center">
        <h3 className="text-sm font-medium text-slate-700 mb-1">
          {title}
        </h3>
        <div className="text-2xl font-bold text-slate-800">
          {currentValue[0]}
        </div>
        <div className="text-xs text-slate-500">
          {min} - {max}
        </div>
      </div>

      <div className="px-2">
        <Slider
          value={currentValue}
          onValueChange={setCurrentValue}
          max={max}
          min={min}
          step={1}
          className="w-full"
          style={{
            '--slider-color': color
          } as React.CSSProperties}
        />
      </div>
    </div>
  )
}
