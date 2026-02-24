import { format, parseISO } from 'date-fns'
import { Sun, CloudSun, Cloud, CloudRain, CloudLightning, Moon, Thermometer, type LucideIcon } from 'lucide-react'
import { useWeather } from '../hooks/useWeather'
import { Spinner } from '../../../components/ui/Spinner'

const iconMap: Record<string, LucideIcon> = {
  sun: Sun,
  'cloud-sun': CloudSun,
  cloud: Cloud,
  'cloud-rain': CloudRain,
  bolt: CloudLightning,
  moon: Moon,
}

export function WeatherSection({ tripId }: { tripId: string }) {
  const { data: weather, isLoading, isError } = useWeather(tripId)

  if (isLoading) return (
    <div className="flex items-center gap-2 text-sm text-gray-400">
      <Spinner size="sm" /> Loading forecast…
    </div>
  )

  if (isError || !weather) return null

  const displayDays = weather.forecast.slice(0, 7)

  return (
    <div>
      <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
        Forecast <span className="normal-case font-normal text-gray-400">· {weather.destination}</span>
      </h2>
      <div className="bg-white border border-gray-100 rounded-lg overflow-x-auto">
        <div className="flex divide-x divide-gray-100 min-w-max">
          {displayDays.map((day) => {
            const WeatherIcon = iconMap[day.icon] ?? Thermometer
            return (
              <div key={day.date} className="flex flex-col items-center px-4 py-3 gap-1.5 w-24">
                <p className="text-xs text-gray-400">{format(parseISO(day.date), 'EEE d')}</p>
                <WeatherIcon size={20} className="text-brand-400" />
                <p className="text-xs font-semibold text-gray-800">{Math.round(day.tempMax)}°</p>
                <p className="text-xs text-gray-400">{Math.round(day.tempMin)}°</p>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
