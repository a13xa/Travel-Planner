import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical, MapPin, Pencil, X, Clock } from 'lucide-react'
import { Activity } from '../../../types'

interface ActivityCardProps {
  activity: Activity
  onEdit: (activity: Activity) => void
  onDelete: (id: string) => void
}

export function ActivityCard({ activity, onEdit, onDelete }: ActivityCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: activity.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  const hasCoords = activity.latitude != null && activity.longitude != null

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`card px-4 py-3 flex gap-3 ${isDragging ? 'shadow-xl' : ''}`}
    >
      <button
        className="flex-shrink-0 text-gray-300 hover:text-gray-500 cursor-grab active:cursor-grabbing mt-0.5"
        {...attributes}
        {...listeners}
        aria-label="Drag to reorder"
      >
        <GripVertical size={16} />
      </button>

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-sm font-semibold text-gray-900">{activity.title}</p>
            {(activity.startTime || activity.locationName) && (
              <div className="flex items-center gap-3 mt-0.5 text-xs text-gray-400">
                {activity.startTime && (
                  <span className="flex items-center gap-1">
                    <Clock size={11} />
                    {activity.startTime}
                    {activity.endTime && ` – ${activity.endTime}`}
                  </span>
                )}
                {activity.locationName && (
                  <span className="flex items-center gap-1">
                    <MapPin size={11} />
                    {activity.locationName}
                  </span>
                )}
              </div>
            )}
          </div>
          <div className="flex gap-1 flex-shrink-0">
            <button
              onClick={() => onEdit(activity)}
              className="btn-ghost text-xs px-2 py-1 gap-1"
              aria-label="Edit activity"
            >
              <Pencil size={11} /> Edit
            </button>
            <button
              onClick={() => onDelete(activity.id)}
              className="btn-ghost text-xs px-2 py-1 text-red-400 hover:text-red-600 hover:bg-red-50"
              aria-label="Delete activity"
            >
              <X size={13} />
            </button>
          </div>
        </div>

        {activity.description && (
          <p className="text-xs text-gray-500 mt-1 line-clamp-2">{activity.description}</p>
        )}

        {hasCoords && (
          <div className="mt-2 rounded-lg overflow-hidden border border-gray-200 h-28">
            <iframe
              title={`Map for ${activity.locationName ?? activity.title}`}
              src={`https://www.openstreetmap.org/export/embed.html?bbox=${activity.longitude! - 0.01},${activity.latitude! - 0.01},${activity.longitude! + 0.01},${activity.latitude! + 0.01}&layer=mapnik&marker=${activity.latitude},${activity.longitude}`}
              className="w-full h-full"
              loading="lazy"
            />
          </div>
        )}
      </div>
    </div>
  )
}
