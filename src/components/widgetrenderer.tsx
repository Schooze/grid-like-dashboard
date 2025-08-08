'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { X } from 'lucide-react'
import GaugeWidget from './widgets/GaugeWidget'
import ButtonWidget from './widgets/ButtonWidget'
import SliderWidget from './widgets/SliderWidget'
import ValueWidget from './widgets/ValueWidget'
import LEDWidget from './widgets/LEDWidget'
import ChartWidget from './widgets/ChartWidget'

interface Widget {
  id: string
  type: string
  x: number
  y: number
  width: number
  height: number
  props: Record<string, any>
}

interface WidgetRendererProps {
  widget: Widget
  isRunning: boolean
  isSelected: boolean
  onRemove: () => void
}

export default function WidgetRenderer({
  widget,
  isRunning,
  isSelected,
  onRemove
}: WidgetRendererProps) {
  const [data, setData] = useState(() => ({
    ...widget.props,
    // Ensure all required props have defaults
    title: widget.props.title || 'Widget',
    value: widget.props.value ?? 50,
    min: widget.props.min ?? 0,
    max: widget.props.max ?? 100,
    color: widget.props.color || '#3b82f6',
    unit: widget.props.unit || '',
    action: widget.props.action || 'toggle',
    type: widget.props.type || 'line'
  }))

  // Simulate real-time data updates when running
  useEffect(() => {
    if (!isRunning) return

    let interval: NodeJS.Timeout

    switch (widget.type) {
      case 'gauge':
      case 'value':
        interval = setInterval(() => {
          setData(prev => ({
            ...prev,
            value: Math.max(prev.min || 0, Math.min(prev.max || 100,
              prev.value + (Math.random() - 0.5) * 10
            ))
          }))
        }, 2000)
        break

      case 'led':
        interval = setInterval(() => {
          setData(prev => ({
            ...prev,
            value: Math.random() > 0.7 ? !prev.value : prev.value
          }))
        }, 3000)
        break
    }

    return () => {
      if (interval) clearInterval(interval)
    }
  }, [isRunning, widget.type])

  const renderWidget = () => {
    switch (widget.type) {
      case 'gauge':
        return <GaugeWidget {...data} />
      case 'button':
        return <ButtonWidget {...data} />
      case 'slider':
        return <SliderWidget {...data} />
      case 'value':
        return <ValueWidget {...data} />
      case 'led':
        return <LEDWidget {...data} />
      case 'chart':
        return <ChartWidget {...data} />
      default:
        return <div className="text-center text-slate-400">Unknown widget</div>
    }
  }

  return (
    <Card className="h-full w-full relative bg-white shadow-sm border border-slate-200 hover:border-slate-300 transition-colors">
      {/* Remove button - only show when selected and not running */}
      {isSelected && !isRunning && (
        <Button
          variant="destructive"
          size="sm"
          className="absolute -top-2 -right-2 z-20 w-6 h-6 p-0 rounded-full"
          onClick={(e) => {
            e.stopPropagation()
            onRemove()
          }}
        >
          <X className="w-3 h-3" />
        </Button>
      )}

      <CardContent className="p-4 h-full flex flex-col">
        {renderWidget()}
      </CardContent>
    </Card>
  )
}
