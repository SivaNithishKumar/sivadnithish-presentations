import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Presentations — Siva D. Nithish',
  description: 'A platform to create and share cinematic presentations.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-black text-text antialiased">
        {children}
      </body>
    </html>
  )
}
