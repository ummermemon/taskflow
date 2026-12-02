import { useEffect, useState } from 'react'
import { ClipboardList, Clock, PlayCircle, CheckCircle, AlertCircle } from 'lucide-react'

import DashboardLayout from '../components/layout/DashboardLayout'
import dashboardService from '../services/dashboardService'

function Dashboard() {
  const [statistics, setStatistics] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await dashboardService.getDashboard()
        setStatistics(response.statistics)
      } catch (err) {
        setError(
          err.response?.data?.message || 'Failed to load dashboard statistics.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchDashboard()
  }, [])

  const statCards = [
    {
      title: 'Total Tasks',
      value: statistics?.total_tasks ?? 0,
      icon: ClipboardList,
      color: 'bg-indigo-50 text-indigo-600',
    },
    {
      title: 'Pending',
      value: statistics?.pending_tasks ?? 0,
      icon: Clock,
      color: 'bg-yellow-50 text-yellow-600',
    },
    {
      title: 'In Progress',
      value: statistics?.in_progress_tasks ?? 0,
      icon: PlayCircle,
      color: 'bg-blue-50 text-blue-600',
    },
    {
      title: 'Completed',
      value: statistics?.completed_tasks ?? 0,
      icon: CheckCircle,
      color: 'bg-green-50 text-green-600',
    },
    {
      title: 'High Priority',
      value: statistics?.high_priority_tasks ?? 0,
      icon: AlertCircle,
      color: 'bg-red-50 text-red-600',
    },
  ]

  return (
    <DashboardLayout>
      <div className="p-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-2 text-sm text-gray-500">
            Welcome back! Here's an overview of your tasks.
          </p>
        </div>

        {loading ? (
          <p className="mt-8 text-sm text-gray-500">Loading statistics...</p>
        ) : error ? (
          <p className="mt-8 rounded-lg bg-red-50 p-4 text-sm text-red-600">
            {error}
          </p>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {statCards.map((card) => {
              const Icon = card.icon

              return (
                <div
                  key={card.title}
                  className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-500">
                      {card.title}
                    </p>

                    <div className={`rounded-lg p-3 ${card.color}`}>
                      <Icon size={20} />
                    </div>
                  </div>

                  <p className="mt-4 text-3xl font-bold text-gray-900">
                    {card.value}
                  </p>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}

export default Dashboard