import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'EventConnect - Event Registration & Volunteer Management',
  description: 'Connect events with volunteers seamlessly',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
