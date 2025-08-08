'use client'

import { useState, useEffect } from 'react'
import WidgetRenderer from './WidgetRenderer'

interface Widget {
  id: string
  type: string
  x: number
  y: number
  width: number
  height: number
  props: Record<string, any>
}

interface DashboardGridProps {
  widgets: Widget[]
  selectedWidget: string | null
  isRunning: boolean
  onSelectWidget: (id: string | null) => void
  onUpdateWidget: (id: string, updates: Partial<Widget>) => void
  onRemoveWidget: (id: string) => void
}

export default function DashboardGrid({
  widgets,
  selectedWidget,
  isRunning,
  onSelectWidget,
  onUpdateWidget,
  onRemoveWidget
}: DashboardGridProps) {
  const [draggedWidget, setDraggedWidget] = useState<string | null>(null)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })

  const gridSize = 60 // Size of each grid cell in pixels
  const gap = 8 // Gap between grid cells

  const handleMouseDown = (e: React.MouseEvent, widgetId: string) => {
    if (!isRunning) return

    e.preventDefault()
    const widget = widgets.find(w => w.id === widgetId)
    if (!widget) return

    const rect = e.currentTarget.getBoundingClientRect()
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    })
    setDraggedWidget(widgetId)
    onSelectWidget(widgetId)
  }

  const handleMouseMove = (e: MouseEvent) => {
    if (!draggedWidget) return

    const gridContainer = document.getElementById('dashboard-grid')
    if (!gridContainer) return

    const containerRect = gridContainer.getBoundingClientRect()
    const x = Math.round((e.clientX - containerRect.left - dragOffset.x) / (gridSize + gap))
    const y = Math.round((e.clientY - containerRect.top - dragOffset.y) / (gridSize + gap))

    // Ensure widgets stay within bounds
    const clampedX = Math.max(0, x)
    const clampedY = Math.max(0, y)

    onUpdateWidget(draggedWidget, { x: clampedX, y: clampedY })
  }

  const handleMouseUp = () => {
    setDraggedWidget(null)
    setDragOffset({ x: 0, y: 0 })
  }

  useEffect(() => {
    if (draggedWidget) {
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
      return () => {
        document.removeEventListener('mousemove', handleMouseMove)
        document.removeEventListener('mouseup', handleMouseUp)
      }
    }
  }, [draggedWidget, dragOffset])

  // Auto-arrange widgets if they overlap
  useEffect(() => {
    if (widgets.length === 0) return

    const newWidgets = [...widgets]
    let changed = false

    newWidgets.forEach((widget, index) => {
      if (widget.x === 0 && widget.y === 0 && index > 0) {
        // Find a suitable position
        let x = 0
        let y = 0
        let positioned = false

        for (let row = 0; row < 20 && !positioned; row++) {
          for (let col = 0; col < 12 && !positioned; col++) {
            const conflicts = newWidgets.some((other, otherIndex) => {
              if (otherIndex >= index) return false
              return (
                col < other.x + other.width &&
                col + widget.width > other.x &&
                row < other.y + other.height &&
                row + widget.height > other.y
              )
            })

            if (!conflicts) {
              widget.x = col
              widget.y = row
              positioned = true
              changed = true
            }
          }
        }
      }
    })

    if (changed) {
      newWidgets.forEach((widget, index) => {
        if (widget !== widgets[index]) {
          onUpdateWidget(widget.id, { x: widget.x, y: widget.y })
        }
      })
    }
  }, [widgets.length])

  return (
    <div className="h-full relative">
      {widgets.length === 0 ? (
        <div className="h-full flex items-center justify-center">
          <div className="text-center text-slate-400">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-slate-100 flex items-center justify-center">
              📊
            </div>
            <h3 className="text-lg font-medium mb-2">No widgets yet</h3>
            <p className="text-sm">Add widgets from the library to get started</p>
          </div>
        </div>
      ) : (
        <div
          id="dashboard-grid"
          className="relative w-full h-full min-h-[600px]"
          style={{
            backgroundImage: `
              linear-gradient(to right, #e2e8f0 1px, transparent 1px),
              linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)
            `,
            backgroundSize: `${gridSize + gap}px ${gridSize + gap}px`,
            backgroundPosition: `${gap/2}px ${gap/2}px`
          }}
        >
          {widgets.map((widget) => (
            <div
              key={widget.id}
              className={`absolute cursor-move transition-shadow ${
                selectedWidget === widget.id
                  ? 'ring-2 ring-blue-500 shadow-lg'
                  : 'hover:shadow-md'
              } ${draggedWidget === widget.id ? 'z-50' : 'z-10'}`}
              style={{
                left: widget.x * (gridSize + gap) + gap/2,
                top: widget.y * (gridSize + gap) + gap/2,
                width: widget.width * gridSize + (widget.width - 1) * gap,
                height: widget.height * gridSize + (widget.height - 1) * gap,
              }}
              onMouseDown={(e) => handleMouseDown(e, widget.id)}
              onClick={() => onSelectWidget(widget.id)}
            >
              <WidgetRenderer
                widget={widget}
                isRunning={isRunning}
                isSelected={selectedWidget === widget.id}
                onRemove={() => onRemoveWidget(widget.id)}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
