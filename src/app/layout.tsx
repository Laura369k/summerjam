import type { Metadata, Viewport } from 'next'
import './globals.css'
import { PetProvider } from '@/context/PetContext'
import { AppShell } from '@/components/AppShell'

export const metadata: Metadata = {
  title: 'PawPlan Premium — Pet Care',
  description:
    'Premium pet-care: diet tracking, weight insights, food recommendations, an AI care assistant, vet finder, and more. Ad-free.',
  icons: {
    icon: '/paw.svg',
  },
}

export const viewport: Viewport = {
  themeColor: '#0f766e',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <PetProvider>
          <AppShell>{children}</AppShell>
        </PetProvider>
      </body>
    </html>
  )
}
