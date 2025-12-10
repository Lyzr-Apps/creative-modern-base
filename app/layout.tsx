import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Competitive Intelligence Tracker',
  description: 'Daily competitive intelligence dashboard for executive decision-making',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  )
}
