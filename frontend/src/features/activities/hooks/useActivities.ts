import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '../../../lib/axios'
import { Activity } from '../../../types'
import { tripKeys } from '../../trips/hooks/useTrips'

interface ReorderPayload {
  activities: { id: string; orderIndex: number }[]
}

export function useActivities(tripId: string) {
  return useQuery({
    queryKey: ['trips', tripId, 'activities'],
    queryFn: () => api.get<Activity[]>(`/trips/${tripId}/activities`).then((r) => r.data),
    enabled: !!tripId,
  })
}

export function useCreateActivity(tripId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data: Omit<Activity, 'id' | 'tripId'>) =>
      api.post<Activity>(`/trips/${tripId}/activities`, data).then((r) => r.data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: tripKeys.detail(tripId) })
    },
  })
}

export function useUpdateActivity(tripId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Activity> }) =>
      api.put<Activity>(`/trips/${tripId}/activities/${id}`, data).then((r) => r.data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: tripKeys.detail(tripId) })
    },
  })
}

export function useDeleteActivity(tripId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (activityId: string) =>
      api.delete(`/trips/${tripId}/activities/${activityId}`),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: tripKeys.detail(tripId) })
    },
  })
}

export function useReorderActivities(tripId: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (payload: ReorderPayload) =>
      api.patch<Activity[]>(`/trips/${tripId}/activities/reorder`, payload).then((r) => r.data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: tripKeys.detail(tripId) })
    },
  })
}
