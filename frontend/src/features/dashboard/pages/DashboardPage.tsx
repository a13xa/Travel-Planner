import { Link } from 'react-router-dom'
import { format, parseISO, differenceInDays } from 'date-fns'
import { useQuery } from '@tanstack/react-query'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { ArrowRight } from 'lucide-react'
import { api } from '../../../lib/axios'
import { DashboardStats } from '../../../types'
import { useAuth } from '../../auth/AuthContext'
import { PageSpinner } from '../../../components/ui/Spinner'
import { useTrips } from '../../trips/hooks/useTrips'

function useDashboardStats() {
  return useQuery({
    queryKey: ['dashboard', 'stats'],
    queryFn: () => api.get<DashboardStats>('/dashboard/stats').then((r) => r.data),
  })
}

export function DashboardPage() {
  const { user } = useAuth()
  const { data: stats, isLoading: statsLoading } = useDashboardStats()
  const { data: allTrips, isLoading: tripsLoading } = useTrips()

  if (statsLoading || tripsLoading) return <PageSpinner />

  const monthlyData = buildMonthlyData(allTrips ?? [])
  const firstName = user?.email?.split('@')[0] ?? ''

  const nextTrip = stats?.nextTrips?.[0]
  const daysUntil = nextTrip
    ? differenceInDays(parseISO(nextTrip.startDate), new Date())
    : null

  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Hey, {firstName}.
        </h1>
        {nextTrip && daysUntil !== null && (
          <p className="text-sm text-gray-400 mt-0.5">
            {daysUntil <= 0
              ? `${nextTrip.destination} is happening now.`
              : daysUntil === 1
              ? `${nextTrip.destination} is tomorrow.`
              : `${nextTrip.destination} in ${daysUntil} days.`}
          </p>
        )}
      </div>

      <div className="bg-white rounded-xl shadow-sm px-6 py-5 flex items-center gap-10">
        <div>
          <p className="text-3xl font-bold text-gray-900 tabular-nums leading-none">
            {stats?.totalTrips ?? 0}
          </p>
          <p className="text-xs text-gray-400 mt-1.5">trips total</p>
        </div>
        <div>
          <p className="text-3xl font-bold text-brand-500 tabular-nums leading-none">
            {stats?.upcomingTrips ?? 0}
          </p>
          <p className="text-xs text-gray-400 mt-1.5">upcoming</p>
        </div>
        <div>
          <p className="text-3xl font-bold text-gray-900 tabular-nums leading-none">
            {stats?.totalActivities ?? 0}
          </p>
          <p className="text-xs text-gray-400 mt-1.5">activities</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        <div className="bg-white rounded-xl shadow-sm px-5 py-4">
          <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">
            Next up
          </h2>
          {(stats?.nextTrips.length ?? 0) === 0 ? (
            <p className="text-sm text-gray-400 py-2">
              No upcoming trips.{' '}
              <Link to="/trips" className="text-brand-500 hover:text-brand-600">
                Plan one?
              </Link>
            </p>
          ) : (
            <div>
              {stats?.nextTrips.map((trip) => (
                <Link
                  key={trip.id}
                  to={`/trips/${trip.id}`}
                  className="flex items-center gap-3 -mx-2 px-2 py-2.5 rounded-lg hover:bg-gray-50 group transition-colors"
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate">{trip.title}</p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {trip.destination} · {format(parseISO(trip.startDate), 'MMM d, yyyy')}
                    </p>
                  </div>
                  <ArrowRight
                    size={14}
                    className="text-gray-200 group-hover:text-brand-400 transition-colors flex-shrink-0"
                  />
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl shadow-sm px-4 pt-4 pb-3">
          <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
            Trips by month
          </h2>
          <div className="h-44">
            {monthlyData.every((d) => d.trips === 0) ? (
              <div className="flex items-center justify-center h-full text-sm text-gray-300">
                No data yet
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 11, fill: '#9ca3af' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    allowDecimals={false}
                    tick={{ fontSize: 11, fill: '#9ca3af' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{ border: '1px solid #e5e7eb', borderRadius: 6, fontSize: 12 }}
                    cursor={{ fill: '#f9fafb' }}
                  />
                  <Bar dataKey="trips" radius={[3, 3, 0, 0]}>
                    {monthlyData.map((_, i) => (
                      <Cell
                        key={i}
                        fill={i === monthlyData.length - 1 ? '#ff913d' : '#ffd4b0'}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

      </div>
    </div>
  )
}

function buildMonthlyData(trips: Array<{ startDate: string }>) {
  const now = new Date()
  const months: Record<string, number> = {}

  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1)
    months[format(d, 'MMM yy')] = 0
  }

  trips.forEach((trip) => {
    const key = format(parseISO(trip.startDate), 'MMM yy')
    if (key in months) months[key]++
  })

  return Object.entries(months).map(([month, trips]) => ({ month, trips }))
}
