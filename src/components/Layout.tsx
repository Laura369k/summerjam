import { NavLink, Outlet } from 'react-router-dom'
import { PetSwitcher } from './PetSwitcher'
import { DisclaimerBar } from './Disclaimer'

const NAV = [
  { to: '/', label: 'Dashboard', icon: '🏠', end: true },
  { to: '/pets', label: 'Pets', icon: '🐾' },
  { to: '/diet', label: 'Diet tracking', icon: '📊' },
  { to: '/weight', label: 'Weight check', icon: '⚖️' },
  { to: '/food', label: 'Food picks', icon: '🥣' },
  { to: '/assistant', label: 'AI assistant', icon: '💬' },
  { to: '/shop', label: 'Where to buy', icon: '🛒' },
  { to: '/vets', label: 'Nearby vets', icon: '🏥' },
  { to: '/reminders', label: 'Reminders', icon: '⏰' },
  { to: '/guides', label: 'Care guides', icon: '📖' },
]

export function Layout() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand">
          <span className="brand-mark" aria-hidden>🐾</span>
          <div>
            <div className="brand-name">PawPlan</div>
            <div className="brand-tier">Premium · Ad-free</div>
          </div>
        </div>
        <PetSwitcher />
      </header>

      <div className="app-body">
        <nav className="app-nav" aria-label="Primary">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.end}
              className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
            >
              <span className="nav-icon" aria-hidden>{n.icon}</span>
              <span className="nav-label">{n.label}</span>
            </NavLink>
          ))}
        </nav>

        <main className="app-main">
          <DisclaimerBar />
          <Outlet />
        </main>
      </div>
    </div>
  )
}
