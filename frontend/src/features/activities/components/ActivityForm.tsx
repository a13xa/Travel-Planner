import { useState, FormEvent } from 'react'
import { Activity, TripDetail } from '../../../types'

type ActivityFormData = Omit<Activity, 'id' | 'tripId'>

interface ActivityFormProps {
  trip: TripDetail
  initialValues?: Partial<Activity>
  onSubmit: (data: ActivityFormData) => Promise<void>
  onCancel: () => void
  submitLabel?: string
}

export function ActivityForm({ trip, initialValues, onSubmit, onCancel, submitLabel = 'Save' }: ActivityFormProps) {
  const [form, setForm] = useState<ActivityFormData>({
    title: initialValues?.title ?? '',
    description: initialValues?.description ?? '',
    date: initialValues?.date ?? trip.startDate,
    startTime: initialValues?.startTime ?? null,
    endTime: initialValues?.endTime ?? null,
    locationName: initialValues?.locationName ?? '',
    latitude: initialValues?.latitude ?? null,
    longitude: initialValues?.longitude ?? null,
    notes: initialValues?.notes ?? '',
    orderIndex: initialValues?.orderIndex ?? 0,
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  function set<K extends keyof ActivityFormData>(field: K, value: ActivityFormData[K]) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      await onSubmit(form)
    } catch (err: unknown) {
      const e = err as { response?: { data?: { detail?: string } } }
      setError(e?.response?.data?.detail ?? 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="form-field">
        <label className="label" htmlFor="act-title">Title</label>
        <input
          id="act-title"
          className="input"
          value={form.title}
          onChange={(e) => set('title', e.target.value)}
          placeholder="e.g. Visit Riga Old Town"
          required
        />
      </div>

      <div className="form-field">
        <label className="label" htmlFor="act-date">Date</label>
        <input
          id="act-date"
          type="date"
          className="input"
          value={form.date}
          min={trip.startDate}
          max={trip.endDate}
          onChange={(e) => set('date', e.target.value)}
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="form-field">
          <label className="label" htmlFor="act-start">Start time</label>
          <input
            id="act-start"
            type="time"
            lang="lv"
            className="input"
            value={form.startTime ?? ''}
            onChange={(e) => set('startTime', e.target.value || null)}
          />
        </div>
        <div className="form-field">
          <label className="label" htmlFor="act-end">End time</label>
          <input
            id="act-end"
            type="time"
            lang="lv"
            className="input"
            value={form.endTime ?? ''}
            onChange={(e) => set('endTime', e.target.value || null)}
          />
        </div>
      </div>

      <div className="form-field">
        <label className="label" htmlFor="act-location">Location name</label>
        <input
          id="act-location"
          className="input"
          value={form.locationName ?? ''}
          onChange={(e) => set('locationName', e.target.value)}
          placeholder="e.g. Old Town, Riga"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="form-field">
          <label className="label" htmlFor="act-lat">Latitude</label>
          <input
            id="act-lat"
            type="number"
            step="any"
            className="input"
            value={form.latitude ?? ''}
            onChange={(e) => set('latitude', e.target.value ? parseFloat(e.target.value) : null)}
            placeholder="56.9460"
          />
        </div>
        <div className="form-field">
          <label className="label" htmlFor="act-lng">Longitude</label>
          <input
            id="act-lng"
            type="number"
            step="any"
            className="input"
            value={form.longitude ?? ''}
            onChange={(e) => set('longitude', e.target.value ? parseFloat(e.target.value) : null)}
            placeholder="24.1059"
          />
        </div>
      </div>

      <div className="form-field">
        <label className="label" htmlFor="act-desc">Description</label>
        <textarea
          id="act-desc"
          className="input resize-none"
          rows={2}
          value={form.description ?? ''}
          onChange={(e) => set('description', e.target.value)}
        />
      </div>

      <div className="form-field">
        <label className="label" htmlFor="act-notes">Notes</label>
        <textarea
          id="act-notes"
          className="input resize-none"
          rows={2}
          value={form.notes ?? ''}
          onChange={(e) => set('notes', e.target.value)}
          placeholder="Reminders, tips, booking references…"
        />
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <button type="button" className="btn-secondary" onClick={onCancel}>Cancel</button>
        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Saving…' : submitLabel}
        </button>
      </div>
    </form>
  )
}
