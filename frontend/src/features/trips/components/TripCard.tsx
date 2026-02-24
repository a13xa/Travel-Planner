import { Link } from 'react-router-dom'
import { format, parseISO, differenceInDays } from 'date-fns'
import { MapPin, Trash2 } from 'lucide-react'
import { Trip } from '../../../types'

interface TripCardProps {
  trip: Trip
  onDelete: (id: string) => void
}

export function TripCard({ trip, onDelete }: TripCardProps) {
  const startDate = parseISO(trip.startDate)
  const endDate = parseISO(trip.endDate)
  const nights = differenceInDays(endDate, startDate)
  const isPast = endDate < new Date()
  const isActive = startDate <= new Date() && endDate >= new Date()

  return (
    <div className="flex items-center gap-4 bg-white px-5 py-4 rounded-lg border border-gray-100 hover:border-gray-200 transition-colors group">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <Link
            to={`/trips/${trip.id}`}
            className="font-semibold text-gray-900 hover:text-brand-600 transition-colors"
          >
            {trip.title}
          </Link>
          {isActive && (
            <span className="text-xs font-medium px-1.5 py-0.5 rounded bg-green-100 text-green-700 leading-tight">
              Active
            </span>
          )}
          {isPast && !isActive && (
            <span className="text-xs font-medium px-1.5 py-0.5 rounded bg-gray-100 text-gray-400 leading-tight">
              Past
            </span>
          )}
        </div>
        <p className="flex items-center gap-1 text-sm text-gray-400 mt-0.5 flex-wrap">
          <MapPin size={11} className="flex-shrink-0" />
          <span>{trip.destination}</span>
          <span className="text-gray-200 mx-0.5">·</span>
          <span>{format(startDate, 'MMM d')} – {format(endDate, 'MMM d, yyyy')}</span>
          <span className="text-gray-200 mx-0.5">·</span>
          <span>{nights} night{nights !== 1 ? 's' : ''}</span>
          <span className="text-gray-200 mx-0.5">·</span>
          <span>{trip.activityCount} activit{trip.activityCount !== 1 ? 'ies' : 'y'}</span>
        </p>
      </div>

      <div className="flex items-center gap-1 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
        <Link to={`/trips/${trip.id}`} className="btn-ghost text-xs px-2.5 py-1.5">
          Open
        </Link>
        <button
          onClick={() => onDelete(trip.id)}
          className="btn-ghost text-xs px-2 py-1.5 text-red-400 hover:text-red-600 hover:bg-red-50"
          aria-label="Delete trip"
        >
          <Trash2 size={13} />
        </button>
      </div>
    </div>
  )
}
