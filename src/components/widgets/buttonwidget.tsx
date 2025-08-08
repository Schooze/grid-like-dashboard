'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'

interface ButtonWidgetProps {
  title: string
  color: string
  action: string
}

export default function ButtonWidget({
  title,
  color = '#10b981',
  action = 'toggle'
}: ButtonWidgetProps) {
  const [isPressed, setIsPressed] = useState(false)
  const [isOn, setIsOn] = useState(false)

  const handleClick = () => {
    if (action === 'toggle') {
      setIsOn(!isOn)
    } else {
      setIsPressed(true)
      setTimeout(() => setIsPressed(false), 200)
    }
  }

  const getButtonStyle = () => {
    if (action === 'toggle') {
      return isOn
        ? { backgroundColor: color, borderColor: color }
        : { backgroundColor: 'transparent', borderColor: color, color: color }
    } else {
      return isPressed
        ? { backgroundColor: color, borderColor: color, transform: 'scale(0.95)' }
        : { backgroundColor: color, borderColor: color }
    }
  }

  return (
    <div className="flex flex-col items-center justify-center h-full gap-3">
      <h3 className="text-sm font-medium text-slate-700 text-center">
        {title}
      </h3>

      <Button
        onClick={handleClick}
        className="w-full h-12 transition-all duration-200 text-white font-medium"
        style={getButtonStyle()}
      >
        {action === 'toggle' ? (isOn ? 'ON' : 'OFF') : 'PRESS'}
      </Button>

      {action === 'toggle' && (
        <div className="text-xs text-slate-500 text-center">
          Status: {isOn ? 'Active' : 'Inactive'}
        </div>
      )}
    </div>
  )
}
