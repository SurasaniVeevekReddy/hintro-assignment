import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Task Board - Manage Your Tasks',
  description: 'A modern task management application with drag and drop functionality',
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
