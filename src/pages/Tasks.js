import { useEffect, useState } from 'react'
import { Plus, Search, ClipboardList } from 'lucide-react'

import DashboardLayout from '../components/layout/DashboardLayout'
import TaskForm from '../components/tasks/TaskForm'
import taskService from '../services/taskService'

function Tasks() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState('')

  const fetchTasks = async () => {
    try {
      setError('')
      const response = await taskService.getTasks()
      setTasks(response.tasks)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load tasks.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTasks()
  }, [])

  const handleCreateTask = async (formData) => {
    try {
      setSaving(true)
      setError('')
      setSuccess('')

      await taskService.createTask(formData)

      setShowForm(false)
      setSuccess('Task created successfully.')

      await fetchTasks()
    } catch (err) {
      const errors = err.response?.data?.errors
      const firstError = errors ? Object.values(errors).flat()[0] : null

      setError(
        firstError ||
        err.response?.data?.message ||
        'Failed to create task.'
      )
    } finally {
      setSaving(false)
    }
  }

  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <DashboardLayout>
      <div className="p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Tasks</h1>
            <p className="mt-2 text-sm text-gray-500">
              Manage and organize all your tasks in one place.
            </p>
          </div>

          <button
            onClick={() => {
              setError('')
              setSuccess('')
              setShowForm(true)
            }}
            className="flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-indigo-700"
          >
            <Plus size={18} />
            Create Task
          </button>
        </div>

        {success && (
          <p className="mt-6 rounded-lg bg-green-50 p-4 text-sm text-green-700">
            {success}
          </p>
        )}

        {error && (
          <p className="mt-6 rounded-lg bg-red-50 p-4 text-sm text-red-600">
            {error}
          </p>
        )}

        <div className="mt-8">
          <div className="relative max-w-md">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tasks..."
              className="w-full rounded-lg border border-gray-300 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>
        </div>

        {loading ? (
          <p className="mt-8 text-sm text-gray-500">Loading tasks...</p>
        ) : filteredTasks.length === 0 ? (
          <div className="mt-8 rounded-xl border border-dashed border-gray-300 bg-white py-16 text-center">
            <ClipboardList size={40} className="mx-auto text-gray-400" />

            <h3 className="mt-4 text-lg font-semibold text-gray-900">
              No tasks found
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              {search
                ? 'Try searching with a different keyword.'
                : 'Create your first task to get started.'}
            </p>
          </div>
        ) : (
          <div className="mt-8 overflow-hidden rounded-xl border border-gray-200 bg-white">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-gray-200 bg-gray-50 text-gray-500">
                  <tr>
                    <th className="px-6 py-4 font-medium">Task</th>
                    <th className="px-6 py-4 font-medium">Status</th>
                    <th className="px-6 py-4 font-medium">Priority</th>
                    <th className="px-6 py-4 font-medium">Due Date</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {filteredTasks.map((task) => (
                    <tr key={task.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <p className="font-medium text-gray-900">
                          {task.title}
                        </p>
                        <p className="mt-1 max-w-xs truncate text-xs text-gray-500">
                          {task.description || 'No description'}
                        </p>
                      </td>

                      <td className="px-6 py-4">
                        <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
                          {task.status?.replace('_', ' ') || 'pending'}
                        </span>
                      </td>

                      <td className="px-6 py-4 capitalize text-gray-600">
                        {task.priority || 'medium'}
                      </td>

                      <td className="px-6 py-4 text-gray-600">
                        {task.due_date || '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {showForm && (
        <TaskForm
          onSubmit={handleCreateTask}
          onClose={() => setShowForm(false)}
          loading={saving}
        />
      )}
    </DashboardLayout>
  )
}

export default Tasks