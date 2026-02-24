import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { format, parseISO } from 'date-fns'
import { MapPin, ChevronRight, Pencil, Trash2, ChevronDown, Download } from 'lucide-react'
import { useTrip, useUpdateTrip, useDeleteTrip } from '../hooks/useTrips'
import { TripForm } from '../components/TripForm'
import { Modal } from '../../../components/ui/Modal'
import { PageSpinner } from '../../../components/ui/Spinner'
import { ActivitiesSection } from '../../activities/components/ActivitiesSection'
import { WeatherSection } from '../components/WeatherSection'

export function TripDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { data: trip, isLoading } = useTrip(id!)
  const updateTrip = useUpdateTrip(id!)
  const deleteTrip = useDeleteTrip()
  const [showEdit, setShowEdit] = useState(false)

  async function handleUpdate(data: Parameters<typeof updateTrip.mutateAsync>[0]) {
    await updateTrip.mutateAsync(data)
    setShowEdit(false)
  }

  async function handleDelete() {
    if (!confirm('Delete this trip and all its activities?')) return
    await deleteTrip.mutateAsync(id!)
    navigate('/trips')
  }

  function handleExportJson() {
    window.open(`/api/trips/${id}/export?format=json`, '_blank')
  }

  function handleExportPdf() {
    window.location.href = `/api/trips/${id}/export?format=pdf`
  }

  if (isLoading) return <PageSpinner />
  if (!trip) return <div className="text-gray-500">Trip not found.</div>

  const startDate = parseISO(trip.startDate)
  const endDate = parseISO(trip.endDate)

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-1.5 text-sm text-gray-400">
        <Link to="/trips" className="hover:text-brand-500 transition-colors">Trips</Link>
        <ChevronRight size={13} />
        <span className="text-gray-700">{trip.title}</span>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-start gap-4 pb-6 border-b border-gray-100">
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-gray-900">{trip.title}</h1>
          <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-gray-400">
            <span className="flex items-center gap-1">
              <MapPin size={13} />
              {trip.destination}
            </span>
            <span className="text-gray-200">·</span>
            <span>
              {format(startDate, 'MMM d')} – {format(endDate, 'MMM d, yyyy')}
            </span>
            <span className="text-gray-200">·</span>
            <span>{trip.activities.length} activit{trip.activities.length !== 1 ? 'ies' : 'y'}</span>
          </div>
          {trip.description && (
            <p className="mt-3 text-gray-500 text-sm leading-relaxed">{trip.description}</p>
          )}
        </div>

        <div className="flex gap-2 flex-shrink-0">
          <button className="btn-ghost text-xs gap-1.5" onClick={() => setShowEdit(true)}>
            <Pencil size={12} /> Edit
          </button>
          <div className="relative group">
            <button className="btn-ghost text-xs gap-1.5">
              <Download size={12} /> Export <ChevronDown size={11} />
            </button>
            <div className="absolute right-0 top-full mt-1 w-36 bg-white border border-gray-100 rounded-lg shadow-lg py-1 hidden group-hover:block z-10">
              <button
                onClick={handleExportJson}
                className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50"
              >
                Export JSON
              </button>
              <button
                onClick={handleExportPdf}
                className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50"
              >
                Export PDF
              </button>
            </div>
          </div>
          <button
            className="btn-ghost text-xs gap-1.5 text-red-400 hover:text-red-600 hover:bg-red-50"
            onClick={handleDelete}
          >
            <Trash2 size={12} /> Delete
          </button>
        </div>
      </div>

      <WeatherSection tripId={id!} />

      <ActivitiesSection trip={trip} />

      {showEdit && (
        <Modal title="Edit trip" onClose={() => setShowEdit(false)}>
          <TripForm
            initialValues={trip}
            onSubmit={handleUpdate}
            onCancel={() => setShowEdit(false)}
            submitLabel="Update trip"
          />
        </Modal>
      )}
    </div>
  )
}
