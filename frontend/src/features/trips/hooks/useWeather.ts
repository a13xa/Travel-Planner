import { useQuery } from '@tanstack/react-query'
import { api } from '../../../lib/axios'
import { WeatherResponse } from '../../../types'

export function useWeather(tripId: string) {
  return useQuery({
    queryKey: ['trips', tripId, 'weather'],
    queryFn: () => api.get<WeatherResponse>(`/trips/${tripId}/weather`).then((r) => r.data),
    enabled: !!tripId,
    staleTime: 1000 * 60 * 30, // weather doesn't change that often
  })
}
