export interface User {
  id: string
  email: string
  role: 'USER' | 'ADMIN'
  createdAt: string
}

export interface AuthResponse {
  accessToken: string
  refreshToken: string
  tokenType: string
  user: User
}

export interface Trip {
  id: string
  title: string
  description: string | null
  startDate: string
  endDate: string
  destination: string
  createdAt: string
  updatedAt: string
  activityCount: number
}

export interface TripDetail extends Omit<Trip, 'activityCount'> {
  activities: Activity[]
}

export interface Activity {
  id: string
  tripId: string
  title: string
  description: string | null
  date: string
  startTime: string | null
  endTime: string | null
  locationName: string | null
  latitude: number | null
  longitude: number | null
  notes: string | null
  orderIndex: number
}

export interface DashboardStats {
  totalTrips: number
  upcomingTrips: number
  totalActivities: number
  nextTrips: Trip[]
}

export interface WeatherForecast {
  date: string
  condition: string
  tempMin: number
  tempMax: number
  humidity: number
  icon: string
}

export interface WeatherResponse {
  destination: string
  forecast: WeatherForecast[]
}

export interface ApiError {
  status: number
  detail: string
  errors?: Record<string, string>
}
