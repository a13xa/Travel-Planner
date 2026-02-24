import { NavLink, useNavigate } from 'react-router-dom'
import { Plane, LayoutDashboard, LogOut } from 'lucide-react'
import { useAuth } from '../../features/auth/AuthContext'

const navItems = [
  { to: '/dashboard', label: 'Dashboard', Icon: LayoutDashboard },
  { to: '/trips', label: 'My Trips', Icon: Plane },
]

export function Sidebar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    await logout()
    navigate('/login')
  }

  return (
    <aside className="w-56 flex-shrink-0 bg-sidebar flex flex-col">
      <div className="px-5 py-5 flex items-center gap-2.5">
        <div className="bg-brand-500 rounded-lg p-1.5">
          <Plane size={15} className="text-white" />
        </div>
        <span className="text-sm font-semibold text-white tracking-tight">Travel Planner</span>
      </div>

      <nav className="flex-1 px-2 py-2 space-y-0.5">
        {navItems.map(({ to, label, Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                isActive
                  ? 'bg-white/10 text-white font-medium'
                  : 'text-white/50 hover:bg-white/5 hover:text-white/80'
              }`
            }
          >
            <Icon size={15} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="px-2 py-4 border-t border-white/10">
        <div className="px-3 mb-1">
          <p className="text-xs text-white/30 truncate">{user?.email}</p>
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-white/40 hover:bg-white/5 hover:text-white/70 transition-colors"
        >
          <LogOut size={14} />
          Sign out
        </button>
      </div>
    </aside>
  )
}
