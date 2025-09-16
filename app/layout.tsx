import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Providers } from './providers'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Whale Watcher - Monitor Flare Network Whales',
  description: 'Track wallet balances, monitor whale transfers, and analyze portfolio performance on Flare Network.',
  keywords: ['Flare Network', 'whale tracking', 'crypto portfolio', 'FLR', 'blockchain analytics'],
  openGraph: {
    title: 'Whale Watcher',
    description: 'Monitor Flare Network whales and track your crypto fortunes.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
