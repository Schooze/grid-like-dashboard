'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Gauge,
  ToggleLeft,
  Sliders,
  Hash,
  Circle,
  TrendingUp,
  Plus
} from 'lucide-react'

interface WidgetType {
  id: string
  name: string
  icon: React.ReactNode
  description: string
  color: string
}

const widgetTypes: WidgetType[] = [
  {
    id: 'gauge',
    name: 'Gauge',
    icon: <Gauge className="w-5 h-5" />,
    description: 'Circular progress indicator',
    color: 'text-blue-600'
  },
  {
    id: 'button',
    name: 'Button',
    icon: <ToggleLeft className="w-5 h-5" />,
    description: 'Interactive control button',
    color: 'text-green-600'
  },
  {
    id: 'slider',
    name: 'Slider',
    icon: <Sliders className="w-5 h-5" />,
    description: 'Range input control',
    color: 'text-purple-600'
  },
  {
    id: 'value',
    name: 'Value Display',
    icon: <Hash className="w-5 h-5" />,
    description: 'Show numeric values',
    color: 'text-amber-600'
  },
  {
    id: 'led',
    name: 'LED Status',
    icon: <Circle className="w-5 h-5" />,
    description: 'Status indicator light',
    color: 'text-green-600'
  },
  {
    id: 'chart',
    name: 'Chart',
    icon: <TrendingUp className="w-5 h-5" />,
    description: 'Data visualization chart',
    color: 'text-red-600'
  }
]

interface WidgetLibraryProps {
  onAddWidget: (type: string) => void
}

export default function WidgetLibrary({ onAddWidget }: WidgetLibraryProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-4">
        <Plus className="w-5 h-5 text-slate-600" />
        <h2 className="font-semibold text-slate-800">Widget Library</h2>
      </div>

      <div className="grid gap-2">
        {widgetTypes.map((widget) => (
          <Card
            key={widget.id}
            className="cursor-pointer hover:shadow-md transition-shadow border-slate-200 hover:border-slate-300"
            onClick={() => onAddWidget(widget.id)}
          >
            <CardContent className="p-3">
              <div className="flex items-center gap-3">
                <div className={`${widget.color} flex-shrink-0`}>
                  {widget.icon}
                </div>
                <div className="min-w-0">
                  <h3 className="font-medium text-sm text-slate-800 truncate">
                    {widget.name}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2">
                    {widget.description}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-6 p-3 bg-slate-50 rounded-lg border border-slate-200">
        <h3 className="font-medium text-sm text-slate-700 mb-2">Quick Start</h3>
        <p className="text-xs text-slate-600">
          Click on any widget above to add it to your dashboard.
          Select widgets to customize their properties.
        </p>
      </div>
    </div>
  )
}
