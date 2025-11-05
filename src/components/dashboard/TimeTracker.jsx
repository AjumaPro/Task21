import { Pause, Square } from 'lucide-react'
import { useState, useEffect } from 'react'

const TimeTracker = () => {
  const [time, setTime] = useState({ hours: 1, minutes: 24, seconds: 8 })
  const [isRunning, setIsRunning] = useState(false)

  useEffect(() => {
    let interval = null
    if (isRunning) {
      interval = setInterval(() => {
        setTime(prev => {
          let newSeconds = prev.seconds + 1
          let newMinutes = prev.minutes
          let newHours = prev.hours

          if (newSeconds >= 60) {
            newSeconds = 0
            newMinutes += 1
          }
          if (newMinutes >= 60) {
            newMinutes = 0
            newHours += 1
          }

          return { hours: newHours, minutes: newMinutes, seconds: newSeconds }
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isRunning])

  const formatTime = (num) => {
    return num.toString().padStart(2, '0')
  }

  return (
    <div className="bg-gradient-to-br from-primary-700 to-primary-900 rounded-lg shadow-lg p-6 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>
      
      <div className="relative z-10">
        <h2 className="text-lg font-semibold mb-4">Time Tracker</h2>
        <div className="text-center mb-6">
          <div className="text-5xl font-bold font-mono mb-2">
            {formatTime(time.hours)}:{formatTime(time.minutes)}:{formatTime(time.seconds)}
          </div>
        </div>
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => setIsRunning(!isRunning)}
            className="w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
          >
            <Pause className="text-white" size={20} />
          </button>
          <button
            onClick={() => {
              setIsRunning(false)
              setTime({ hours: 0, minutes: 0, seconds: 0 })
            }}
            className="w-12 h-12 rounded-full bg-red-500 hover:bg-red-600 flex items-center justify-center transition-colors"
          >
            <Square className="text-white" size={16} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default TimeTracker

