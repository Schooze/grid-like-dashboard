'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Play, Pause, Settings, Plus, Grid3X3 } from 'lucide-react'
import WidgetLibrary from './WidgetLibrary'
import DashboardGrid from './DashboardGrid'
import PropertiesPanel from './PropertiesPanel'

interface Widget {
  id: string
  type: string
  x: number
  y: number
  width: number
  height: number
  props: Record<string, any>
}

export default function Dashboard() {
  const [widgets, setWidgets] = useState<Widget[]>([
    {
      id: 'demo-gauge-1',
      type: 'gauge',
      x: 0,
      y: 0,
      width: 2,
      height: 2,
      props: { title: 'Temperature', min: 0, max: 100, value: 72, color: '#ef4444' }
    },
    {
      id: 'demo-button-1',
      type: 'button',
      x: 2,
      y: 0,
      width: 2,
      height: 2,
      props: { title: 'LED Control', color: '#10b981', action: 'toggle' }
    },
    {
      id: 'demo-slider-1',
      type: 'slider',
      x: 4,
      y: 0,
      width: 2,
      height: 2,
      props: { title: 'Brightness', min: 0, max: 255, value: 128, color: '#8b5cf6' }
    },
    {
      id: 'demo-value-1',
      type: 'value',
      x: 0,
      y: 2,
      width: 2,
      height: 2,
      props: { title: 'Humidity', value: 65.2, unit: '%', color: '#3b82f6' }
    },
    {
      id: 'demo-led-1',
      type: 'led',
      x: 2,
      y: 2,
      width: 2,
      height: 2,
      props: { title: 'Connection', value: true, color: '#10b981' }
    },
    {
      id: 'demo-chart-1',
      type: 'chart',
      x: 4,
      y: 2,
      width: 4,
      height: 3,
      props: { title: 'Sensor Data', type: 'line', color: '#f59e0b' }
    }
  ])
  const [selectedWidget, setSelectedWidget] = useState<string | null>(null)
  const [isRunning, setIsRunning] = useState(true)
  const [showProperties, setShowProperties] = useState(false)

  const addWidget = (type: string) => {
    const newWidget: Widget = {
      id: `widget-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      type,
      x: 0,
      y: 0,
      width: type === 'chart' ? 4 : 2,
      height: type === 'chart' ? 3 : 2,
      props: getDefaultProps(type)
    }
    setWidgets(prev => [...prev, newWidget])
  }

  const updateWidget = (id: string, updates: Partial<Widget>) => {
    setWidgets(prev => prev.map(w => w.id === id ? { ...w, ...updates } : w))
  }

  const removeWidget = (id: string) => {
    setWidgets(prev => prev.filter(w => w.id !== id))
    if (selectedWidget === id) {
      setSelectedWidget(null)
    }
  }

  const getDefaultProps = (type: string) => {
    switch (type) {
      case 'gauge':
        return { title: 'Gauge', min: 0, max: 100, value: 50, color: '#3b82f6' }
      case 'button':
        return { title: 'Button', color: '#10b981', action: 'toggle' }
      case 'slider':
        return { title: 'Slider', min: 0, max: 100, value: 50, color: '#8b5cf6' }
      case 'value':
        return { title: 'Value', value: 42, unit: '°C', color: '#f59e0b' }
      case 'led':
        return { title: 'Status', value: true, color: '#10b981' }
      case 'chart':
        return { title: 'Chart', type: 'line', color: '#ef4444' }
      default:
        return {}
    }
  }

  return (
    <div className="h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 p-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Grid3X3 className="w-6 h-6 text-blue-600" />
            <h1 className="text-xl font-semibold text-slate-800">Blynk Dashboard</h1>
          </div>
          <Badge variant={isRunning ? "default" : "secondary"} className="bg-green-100 text-green-800">
            {isRunning ? 'Running' : 'Stopped'}
          </Badge>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsRunning(!isRunning)}
            className="flex items-center gap-2"
          >
            {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {isRunning ? 'Stop' : 'Run'}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowProperties(!showProperties)}
            className="flex items-center gap-2"
          >
            <Settings className="w-4 h-4" />
            Properties
          </Button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <div className="w-64 bg-white border-r border-slate-200 p-4">
          <WidgetLibrary onAddWidget={addWidget} />
        </div>

        {/* Main Grid Area */}
        <div className="flex-1 p-4 overflow-auto">
          <DashboardGrid
            widgets={widgets}
            selectedWidget={selectedWidget}
            isRunning={isRunning}
            onSelectWidget={setSelectedWidget}
            onUpdateWidget={updateWidget}
            onRemoveWidget={removeWidget}
          />
        </div>

        {/* Properties Panel */}
        {showProperties && selectedWidget && (
          <div className="w-80 bg-white border-l border-slate-200">
            <PropertiesPanel
              widget={widgets.find(w => w.id === selectedWidget)}
              onUpdateWidget={updateWidget}
              onClose={() => setShowProperties(false)}
            />
          </div>
        )}
      </div>
    </div>
  )
}
