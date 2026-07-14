import type { Reminder } from '../types'

// Feeding reminders. Uses the browser Notification API for pop-up alerts while
// the app is open, plus an in-app scheduler that fires callbacks at the next
// matching time. (A production build would also register a service worker /
// push subscription for reminders while the app is closed.)

export function notificationsSupported(): boolean {
  return typeof window !== 'undefined' && 'Notification' in window
}

export function permission(): NotificationPermission {
  if (!notificationsSupported()) return 'denied'
  return Notification.permission
}

export async function requestPermission(): Promise<NotificationPermission> {
  if (!notificationsSupported()) return 'denied'
  try {
    return await Notification.requestPermission()
  } catch {
    return 'denied'
  }
}

export function notify(title: string, body: string): void {
  if (!notificationsSupported() || Notification.permission !== 'granted') return
  try {
    new Notification(title, { body, icon: '/paw.svg' })
  } catch {
    // ignore
  }
}

/** Milliseconds from `from` until the reminder next fires, or null if disabled. */
export function nextFireDelay(reminder: Reminder, from = new Date()): number | null {
  if (!reminder.enabled) return null
  const [h, m] = reminder.time.split(':').map(Number)
  if (Number.isNaN(h) || Number.isNaN(m)) return null

  const days = reminder.days.length ? reminder.days : [0, 1, 2, 3, 4, 5, 6]

  for (let offset = 0; offset < 8; offset++) {
    const candidate = new Date(from)
    candidate.setDate(from.getDate() + offset)
    candidate.setHours(h, m, 0, 0)
    if (candidate.getTime() <= from.getTime()) continue
    if (days.includes(candidate.getDay())) {
      return candidate.getTime() - from.getTime()
    }
  }
  return null
}

export function nextFireDate(reminder: Reminder, from = new Date()): Date | null {
  const delay = nextFireDelay(reminder, from)
  return delay == null ? null : new Date(from.getTime() + delay)
}

const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export function describeDays(days: number[]): string {
  if (!days.length || days.length === 7) return 'Every day'
  const sorted = [...days].sort((a, b) => a - b)
  if (sorted.join(',') === '1,2,3,4,5') return 'Weekdays'
  if (sorted.join(',') === '0,6') return 'Weekends'
  return sorted.map((d) => DAY_LABELS[d]).join(', ')
}
