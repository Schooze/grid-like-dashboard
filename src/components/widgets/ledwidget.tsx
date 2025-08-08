'use client'

interface LEDWidgetProps {
  title: string
  value: boolean
  color: string
}

export default function LEDWidget({
  title,
  value = false,
  color = '#10b981'
}: LEDWidgetProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full">
      <h3 className="text-sm font-medium text-slate-700 mb-4 text-center">
        {title}
      </h3>

      <div className="relative">
        {/* LED Circle */}
        <div
          className={`w-16 h-16 rounded-full transition-all duration-300 ${
            value ? 'shadow-lg' : 'shadow-inner'
          }`}
          style={{
            backgroundColor: value ? color : '#e2e8f0',
            boxShadow: value
              ? `0 0 20px ${color}40, 0 0 40px ${color}20, 0 4px 8px rgba(0,0,0,0.1)`
              : 'inset 0 2px 4px rgba(0,0,0,0.1)'
          }}
        >
          {/* Inner glow effect */}
          {value && (
            <div
              className="absolute inset-2 rounded-full"
              style={{
                backgroundColor: color,
                filter: 'brightness(1.3)',
                opacity: 0.6
              }}
            />
          )}
        </div>

        {/* Reflection effect */}
        <div
          className="absolute top-2 left-4 w-4 h-4 rounded-full bg-white opacity-30"
          style={{
            background: 'linear-gradient(135deg, white 0%, transparent 50%)'
          }}
        />
      </div>

      <div className="mt-3 text-center">
        <span className="text-xs font-medium text-slate-600">
          {value ? 'ONLINE' : 'OFFLINE'}
        </span>
      </div>
    </div>
  )
}
