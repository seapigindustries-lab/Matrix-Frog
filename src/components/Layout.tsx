import { Outlet, NavLink } from 'react-router-dom'

const tabs = [
  { to: '/', label: 'Matrix', icon: '⊞' },
  { to: '/daily', label: 'Daily', icon: '🐸' },
]

export default function Layout() {
  return (
    <div className="flex flex-col h-full bg-frog-50">
      <header className="bg-frog-800 text-white px-4 py-3 flex items-center justify-between">
        <h1 className="text-lg font-bold tracking-tight">Matrix Frog</h1>
        <span className="text-xs text-frog-300">Sort the Chaos. Eat the Frog.</span>
      </header>

      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>

      <nav className="bg-white border-t border-frog-200 flex">
        {tabs.map(({ to, label, icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex-1 flex flex-col items-center py-2 text-xs font-medium transition-colors ${
                isActive
                  ? 'text-frog-700 border-t-2 border-frog-500'
                  : 'text-gray-500 border-t-2 border-transparent'
              }`
            }
          >
            <span className="text-lg">{icon}</span>
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
