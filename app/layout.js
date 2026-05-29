import { Syne, DM_Sans, DM_Mono } from 'next/font/google'
import './globals.css'

export const metadata = {
  title: 'RailSeat — Find Vacant Train Berths Instantly',
  description: 'Check vacant berths on any Indian Railways train. Find available seats with multi-hop journey paths. Free chart vacancy checker.',
  keywords: 'IRCTC, chart vacancy, vacant berths, train seats, Indian Railways, seat availability',
  openGraph: {
    title: 'RailSeat — Find Vacant Train Berths Instantly',
    description: 'Check vacant berths on any Indian Railways train. Free, fast, and easy.',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-cream min-h-screen">
        {children}
      </body>
    </html>
  )
}
