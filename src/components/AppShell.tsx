'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'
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

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname()

  return (
    <div className="app-shell">
      <header className="app-header">
        <Link href="/" className="brand">
          <span className="brand-mark" aria-hidden>🐾</span>
          <div>
            <div className="brand-name">PawPlan</div>
            <div className="brand-tier">Premium · Ad-free</div>
          </div>
        </Link>
        <PetSwitcher />
      </header>

      <div className="app-body">
        <nav className="app-nav" aria-label="Primary">
          {NAV.map((n) => {
            const active = n.end ? pathname === n.to : pathname.startsWith(n.to)
            return (
              <Link
                key={n.to}
                href={n.to}
                className={`nav-item${active ? ' active' : ''}`}
                aria-current={active ? 'page' : undefined}
              >
                <span className="nav-icon" aria-hidden>{n.icon}</span>
                <span className="nav-label">{n.label}</span>
              </Link>
            )
          })}
        </nav>

        <main className="app-main">
          <DisclaimerBar />
          {children}
        </main>
      </div>
    </div>
  )
}
