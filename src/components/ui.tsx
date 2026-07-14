import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import type { WeightStatus } from '../lib/weight'

export function PageHeader({ title, subtitle, icon }: { title: string; subtitle?: string; icon?: string }) {
  return (
    <div className="page-header">
      <h1>
        {icon && <span aria-hidden>{icon} </span>}
        {title}
      </h1>
      {subtitle && <p className="page-subtitle">{subtitle}</p>}
    </div>
  )
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <section className={`card ${className}`}>{children}</section>
}

export function NoPet() {
  return (
    <div className="empty-state">
      <div className="empty-emoji" aria-hidden>🐾</div>
      <h2>No pet selected</h2>
      <p>Add a pet profile to unlock personalized diet tracking, health insights, and care.</p>
      <Link to="/pets" className="btn primary">Add a pet</Link>
    </div>
  )
}

const STATUS_LABELS: Record<WeightStatus, string> = {
  underweight: 'Underweight',
  healthy: 'Healthy weight',
  overweight: 'Overweight',
  obese: 'Obese',
}

export function StatusBadge({ status }: { status: WeightStatus }) {
  return <span className={`badge status-${status}`}>{STATUS_LABELS[status]}</span>
}
