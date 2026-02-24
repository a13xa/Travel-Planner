import { useState, FormEvent } from 'react'
import { Trip } from '../../../types'

type TripFormData = {
  title: string
  description: string
  startDate: string
  endDate: string
  destination: string
}

interface TripFormProps {
  initialValues?: Partial<Trip>
  onSubmit: (data: TripFormData) => Promise<void>
  onCancel: () => void
  submitLabel?: string
}

export function TripForm({ initialValues, onSubmit, onCancel, submitLabel = 'Save' }: TripFormProps) {
  const [form, setForm] = useState<TripFormData>({
    title: initialValues?.title ?? '',
    description: initialValues?.description ?? '',
    startDate: initialValues?.startDate ?? '',
    endDate: initialValues?.endDate ?? '',
    destination: initialValues?.destination ?? '',
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  function setField(field: keyof TripFormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (form.endDate < form.startDate) {
      setError('End date cannot be before start date')
      return
    }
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
        <label className="label" htmlFor="trip-title">Trip title</label>
        <input
          id="trip-title"
          className="input"
          value={form.title}
          onChange={(e) => setField('title', e.target.value)}
          placeholder="e.g. Summer in Latvia"
          required
        />
      </div>

      <div className="form-field">
        <label className="label" htmlFor="trip-destination">Destination</label>
        <input
          id="trip-destination"
          className="input"
          value={form.destination}
          onChange={(e) => setField('destination', e.target.value)}
          placeholder="e.g. Liepāja, Latvia"
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="form-field">
          <label className="label" htmlFor="trip-start">Start date</label>
          <input
            id="trip-start"
            type="date"
            className="input"
            value={form.startDate}
            onChange={(e) => setField('startDate', e.target.value)}
            required
          />
        </div>
        <div className="form-field">
          <label className="label" htmlFor="trip-end">End date</label>
          <input
            id="trip-end"
            type="date"
            className="input"
            value={form.endDate}
            onChange={(e) => setField('endDate', e.target.value)}
            min={form.startDate}
            required
          />
        </div>
      </div>

      <div className="form-field">
        <label className="label" htmlFor="trip-desc">Description <span className="text-gray-400 font-normal">(optional)</span></label>
        <textarea
          id="trip-desc"
          className="input resize-none"
          rows={3}
          value={form.description}
          onChange={(e) => setField('description', e.target.value)}
          placeholder="What's the plan for this trip?"
        />
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <button type="button" className="btn-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Saving…' : submitLabel}
        </button>
      </div>
    </form>
  )
}
