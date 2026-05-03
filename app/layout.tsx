import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Dunning Optimizer — Recover Failed Subscription Payments',
  description: 'A/B test dunning email sequences, payment retry timing, and incentives to maximize subscription recovery rates. Integrates with Stripe and Paddle.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="95081c00-8cc8-4bd2-85e8-b5247e45dbd7"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
