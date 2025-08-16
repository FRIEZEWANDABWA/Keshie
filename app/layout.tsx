import type { Metadata } from 'next'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'
import { Navigation } from '@/components/Navigation'
import { AIChat } from '@/components/AIChat'

export const metadata: Metadata = {
  title: 'Keshie Muchai - Communications & Marketing Professional',
  description: 'Communications & Marketing Professional with 6+ years of experience in corporate communications, brand strategy, media relations, and content creation.',
  keywords: 'communications, marketing, brand strategy, media relations, content creation, photography, Nairobi, Kenya',
  authors: [{ name: 'Keshie Muchai' }],
  viewport: 'width=device-width, initial-scale=1',
  openGraph: {
    title: 'Keshie Muchai - Communications & Marketing Professional',
    description: 'Strategic communications leader with creative advantage',
    type: 'website',
    locale: 'en_US',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider>
          <Navigation />
          <main>{children}</main>
          <AIChat />
        </ThemeProvider>
      </body>
    </html>
  )
}