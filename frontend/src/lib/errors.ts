import { AxiosError } from 'axios'

export function extractErrorMessage(err: unknown): string {
  if (err instanceof AxiosError) {
    const data = err.response?.data
    if (data?.detail) return data.detail
    if (data?.message) return data.message
    if (err.response?.status === 401) return 'Invalid email or password'
    if (err.response?.status === 403) return 'You don\'t have permission to do that'
    if (err.response?.status === 404) return 'Not found'
    if (err.response?.status === 409) return data?.detail ?? 'A conflict occurred'
  }
  if (err instanceof Error) return err.message
  return 'Something went wrong. Please try again.'
}
