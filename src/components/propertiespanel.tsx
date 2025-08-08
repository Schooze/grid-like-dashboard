'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Slider } from '@/components/ui/slider'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { X, Settings } from 'lucide-react'

interface Widget {
  id: string
  type: string
  x: number
  y: number
  width: number
  height: number
  props: Record<string, any>
}

interface PropertiesPanelProps {
  widget?: Widget
  onUpdateWidget: (id: string, updates: Partial<Widget>) => void
  onClose: () => void
}

export default function PropertiesPanel({
  widget,
  onUpdateWidget,
  onClose
}: PropertiesPanelProps) {
  if (!widget) return null

  const [localProps, setLocalProps] = useState(widget.props)

  const updateProp = (key: string, value: any) => {
    const newProps = { ...localProps, [key]: value }
    setLocalProps(newProps)
    onUpdateWidget(widget.id, { props: newProps })
  }

  const updateDimensions = (width?: number, height?: number) => {
    const updates: Partial<Widget> = {}
    if (width !== undefined) updates.width = width
    if (height !== undefined) updates.height = height
    onUpdateWidget(widget.id, updates)
  }

  const getWidgetIcon = (type: string) => {
    switch (type) {
      case 'gauge': return '⚡'
      case 'button': return '🔘'
      case 'slider': return '🎚️'
      case 'value': return '📊'
      case 'led': return '💡'
      case 'chart': return '📈'
      default: return '📦'
    }
  }

  const colorOptions = [
    { name: 'Blue', value: '#3b82f6' },
    { name: 'Green', value: '#10b981' },
    { name: 'Purple', value: '#8b5cf6' },
    { name: 'Red', value: '#ef4444' },
    { name: 'Orange', value: '#f59e0b' },
    { name: 'Pink', value: '#ec4899' },
    { name: 'Teal', value: '#14b8a6' },
    { name: 'Indigo', value: '#6366f1' },
  ]

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="p-4 border-b border-slate-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Settings className="w-5 h-5 text-slate-600" />
          <h2 className="font-semibold text-slate-800">Properties</h2>
        </div>
        <Button variant="ghost" size="sm" onClick={onClose}>
          <X className="w-4 h-4" />
        </Button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Widget Info */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <span className="text-lg">{getWidgetIcon(widget.type)}</span>
              {widget.type.charAt(0).toUpperCase() + widget.type.slice(1)} Widget
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="title" className="text-xs font-medium text-slate-600">
                Title
              </Label>
              <Input
                id="title"
                value={localProps.title || ''}
                onChange={(e) => updateProp('title', e.target.value)}
                className="mt-1"
              />
            </div>
          </CardContent>
        </Card>

        {/* Widget-specific properties */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Widget Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Color picker */}
            <div>
              <Label className="text-xs font-medium text-slate-600">Color</Label>
              <div className="mt-2 grid grid-cols-4 gap-2">
                {colorOptions.map((color) => (
                  <button
                    key={color.value}
                    className={`w-8 h-8 rounded-full border-2 transition-all ${
                      localProps.color === color.value
                        ? 'border-slate-400 scale-110'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                    style={{ backgroundColor: color.value }}
                    onClick={() => updateProp('color', color.value)}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            {/* Type-specific settings */}
            {(widget.type === 'gauge' || widget.type === 'slider') && (
              <>
                <div>
                  <Label htmlFor="min" className="text-xs font-medium text-slate-600">
                    Minimum Value
                  </Label>
                  <Input
                    id="min"
                    type="number"
                    value={localProps.min || 0}
                    onChange={(e) => updateProp('min', Number(e.target.value))}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="max" className="text-xs font-medium text-slate-600">
                    Maximum Value
                  </Label>
                  <Input
                    id="max"
                    type="number"
                    value={localProps.max || 100}
                    onChange={(e) => updateProp('max', Number(e.target.value))}
                    className="mt-1"
                  />
                </div>
              </>
            )}

            {widget.type === 'value' && (
              <div>
                <Label htmlFor="unit" className="text-xs font-medium text-slate-600">
                  Unit
                </Label>
                <Input
                  id="unit"
                  value={localProps.unit || ''}
                  onChange={(e) => updateProp('unit', e.target.value)}
                  placeholder="°C, %, V, etc."
                  className="mt-1"
                />
              </div>
            )}

            {widget.type === 'button' && (
              <div>
                <Label htmlFor="action" className="text-xs font-medium text-slate-600">
                  Action Type
                </Label>
                <Select value={localProps.action || 'toggle'} onValueChange={(value) => updateProp('action', value)}>
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="toggle">Toggle</SelectItem>
                    <SelectItem value="momentary">Momentary</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Layout Settings */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm">Layout</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label className="text-xs font-medium text-slate-600">
                Width: {widget.width} units
              </Label>
              <Slider
                value={[widget.width]}
                onValueChange={([value]) => updateDimensions(value)}
                min={1}
                max={6}
                step={1}
                className="mt-2"
              />
            </div>
            <div>
              <Label className="text-xs font-medium text-slate-600">
                Height: {widget.height} units
              </Label>
              <Slider
                value={[widget.height]}
                onValueChange={([value]) => updateDimensions(undefined, value)}
                min={1}
                max={4}
                step={1}
                className="mt-2"
              />
            </div>
            <div className="text-xs text-slate-500">
              Position: ({widget.x}, {widget.y})
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
