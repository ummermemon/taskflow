import { NavLink, useNavigate } from 'react-router-dom'
import { LayoutDashboard, ListTodo, LogOut, CheckSquare } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

function Sidebar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  const navItems = [
    {
      name: 'Dashboard',
      path: '/dashboard',
      icon: LayoutDashboard,
    },
    {
      name: 'My Tasks',
      path: '/tasks',
      icon: ListTodo,
    },
  ]

  return (
    <aside className="flex h-screen w-64 flex-col border-r border-gray-200 bg-white">
      <div className="flex h-20 items-center gap-3 border-b border-gray-200 px-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
          <CheckSquare size={22} />
        </div>

        <h1 className="text-2xl font-bold text-gray-900">TaskFlow</h1>
      </div>

      <nav className="flex-1 space-y-2 px-4 py-6">
        <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
          Menu
        </p>

        {navItems.map((item) => {
          const Icon = item.icon

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-600'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`
              }
            >
              <Icon size={20} />
              {item.name}
            </NavLink>
          )
        })}
      </nav>

      <div className="border-t border-gray-200 p-4">
        <div className="mb-4 px-2">
          <p className="truncate text-sm font-semibold text-gray-900">
            {user?.name || 'User'}
          </p>
          <p className="truncate text-xs text-gray-500">
            {user?.email}
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-red-600 transition hover:bg-red-50"
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </aside>
  )
}

export default Sidebar