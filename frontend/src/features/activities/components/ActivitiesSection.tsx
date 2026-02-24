import { useState } from 'react'
import { format, parseISO, eachDayOfInterval } from 'date-fns'
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core'
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  arrayMove,
} from '@dnd-kit/sortable'
import { Activity, TripDetail } from '../../../types'
import { ActivityCard } from './ActivityCard'
import { ActivityForm } from './ActivityForm'
import { Modal } from '../../../components/ui/Modal'
import { useCreateActivity, useUpdateActivity, useDeleteActivity, useReorderActivities } from '../hooks/useActivities'

interface ActivitiesSectionProps {
  trip: TripDetail
}

export function ActivitiesSection({ trip }: ActivitiesSectionProps) {
  const [showCreate, setShowCreate] = useState(false)
  const [editingActivity, setEditingActivity] = useState<Activity | null>(null)
  const [localActivities, setLocalActivities] = useState<Activity[]>(trip.activities)

  const createActivity = useCreateActivity(trip.id)
  const updateActivity = useUpdateActivity(trip.id)
  const deleteActivity = useDeleteActivity(trip.id)
  const reorderActivities = useReorderActivities(trip.id)

  if (JSON.stringify(localActivities.map(a => a.id)) !== JSON.stringify(trip.activities.map(a => a.id))) {
    setLocalActivities(trip.activities)
  }

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  const tripDays = eachDayOfInterval({ start: parseISO(trip.startDate), end: parseISO(trip.endDate) })

  function getActivitiesForDay(date: Date) {
    const dateStr = format(date, 'yyyy-MM-dd')
    return localActivities.filter((a) => a.date === dateStr)
  }

  async function handleDragEnd(event: DragEndEvent, dayActivities: Activity[]) {
    const { active, over } = event
    if (!over || active.id === over.id) return

    const oldIndex = dayActivities.findIndex((a) => a.id === active.id)
    const newIndex = dayActivities.findIndex((a) => a.id === over.id)
    const reordered = arrayMove(dayActivities, oldIndex, newIndex)

    const updatedAll = localActivities.map((a) => {
      const newIdx = reordered.findIndex((r) => r.id === a.id)
      return newIdx !== -1 ? { ...a, orderIndex: newIdx } : a
    })
    setLocalActivities(updatedAll)

    reorderActivities.mutate({
      activities: reordered.map((a, i) => ({ id: a.id, orderIndex: i })),
    })
  }

  async function handleCreate(data: Omit<Activity, 'id' | 'tripId'>) {
    await createActivity.mutateAsync(data)
    setShowCreate(false)
  }

  async function handleUpdate(data: Omit<Activity, 'id' | 'tripId'>) {
    await updateActivity.mutateAsync({ id: editingActivity!.id, data })
    setEditingActivity(null)
  }

  async function handleDelete(id: string) {
    if (!confirm('Remove this activity?')) return
    await deleteActivity.mutateAsync(id)
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Itinerary</h2>
        <button className="btn-primary text-sm" onClick={() => setShowCreate(true)}>
          + Add activity
        </button>
      </div>

      <div className="space-y-8">
        {tripDays.map((day, i) => {
          const dayActivities = getActivitiesForDay(day)
          const dateStr = format(day, 'yyyy-MM-dd')

          return (
            <div key={dateStr}>
              <div className="flex items-center gap-3 mb-3">
                <div className="flex-shrink-0">
                  <p className="text-xs font-semibold text-brand-500 uppercase tracking-wide leading-none">
                    Day {i + 1}
                  </p>
                  <p className="text-sm font-semibold text-gray-800 mt-0.5">
                    {format(day, 'EEEE, MMMM d')}
                  </p>
                </div>
                <div className="flex-1 border-t border-gray-100" />
                {dayActivities.length === 0 && (
                  <span className="text-xs text-gray-300 italic">Nothing planned</span>
                )}
              </div>

              {dayActivities.length > 0 && (
                <DndContext
                  sensors={sensors}
                  collisionDetection={closestCenter}
                  onDragEnd={(e) => handleDragEnd(e, dayActivities)}
                >
                  <SortableContext
                    items={dayActivities.map((a) => a.id)}
                    strategy={verticalListSortingStrategy}
                  >
                    <div className="space-y-2">
                      {dayActivities.map((activity) => (
                        <ActivityCard
                          key={activity.id}
                          activity={activity}
                          onEdit={setEditingActivity}
                          onDelete={handleDelete}
                        />
                      ))}
                    </div>
                  </SortableContext>
                </DndContext>
              )}
            </div>
          )
        })}
      </div>

      {showCreate && (
        <Modal title="Add activity" onClose={() => setShowCreate(false)} size="lg">
          <ActivityForm
            trip={trip}
            onSubmit={handleCreate}
            onCancel={() => setShowCreate(false)}
            submitLabel="Add activity"
          />
        </Modal>
      )}

      {editingActivity && (
        <Modal title="Edit activity" onClose={() => setEditingActivity(null)} size="lg">
          <ActivityForm
            trip={trip}
            initialValues={editingActivity}
            onSubmit={handleUpdate}
            onCancel={() => setEditingActivity(null)}
            submitLabel="Update activity"
          />
        </Modal>
      )}
    </div>
  )
}
