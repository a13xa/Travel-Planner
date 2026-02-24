import { useState } from 'react'
import { useTrips, useCreateTrip, useDeleteTrip } from '../hooks/useTrips'
import { TripCard } from '../components/TripCard'
import { TripForm } from '../components/TripForm'
import { Modal } from '../../../components/ui/Modal'
import { PageSpinner } from '../../../components/ui/Spinner'
import { EmptyState } from '../../../components/ui/EmptyState'

export function TripsPage() {
  const { data: trips, isLoading } = useTrips()
  const createTrip = useCreateTrip()
  const deleteTrip = useDeleteTrip()
  const [showCreate, setShowCreate] = useState(false)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  async function handleCreate(data: Parameters<typeof createTrip.mutateAsync>[0]) {
    await createTrip.mutateAsync(data)
    setShowCreate(false)
  }

  async function handleDelete(id: string) {
    if (!confirm('Delete this trip and all its activities? This cannot be undone.')) return
    setDeletingId(id)
    try {
      await deleteTrip.mutateAsync(id)
    } finally {
      setDeletingId(null)
    }
  }

  if (isLoading) return <PageSpinner />

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Trips</h1>
          <p className="text-sm text-gray-400 mt-0.5">
            {trips?.length ?? 0} trip{trips?.length !== 1 ? 's' : ''} planned
          </p>
        </div>
        <button className="btn-primary" onClick={() => setShowCreate(true)}>
          + New trip
        </button>
      </div>

      {trips?.length === 0 ? (
        <EmptyState
          title="No trips yet"
          description="Start planning your first adventure."
          action={
            <button className="btn-primary" onClick={() => setShowCreate(true)}>
              Plan a trip
            </button>
          }
        />
      ) : (
        <div className="space-y-2">
          {trips?.map((trip) => (
            <div key={trip.id} className={deletingId === trip.id ? 'opacity-50 pointer-events-none' : ''}>
              <TripCard trip={trip} onDelete={handleDelete} />
            </div>
          ))}
        </div>
      )}

      {showCreate && (
        <Modal title="New trip" onClose={() => setShowCreate(false)}>
          <TripForm
            onSubmit={handleCreate}
            onCancel={() => setShowCreate(false)}
            submitLabel="Create trip"
          />
        </Modal>
      )}
    </div>
  )
}
