'use client'
import { Train, Github } from 'lucide-react'
import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/80 backdrop-blur-md border-b border-ink-100/60">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-7 h-7 bg-rail rounded-md flex items-center justify-center group-hover:bg-rail-600 transition-colors">
            <Train className="w-4 h-4 text-white" strokeWidth={2.5} />
          </div>
          <span className="font-display font-700 text-lg tracking-tight text-ink-800">
            Rail<span className="text-rail">Seat</span>
          </span>
        </Link>
        <div className="flex items-center gap-4">
          <Link href="/#how-it-works" className="text-sm text-ink-400 hover:text-ink-800 transition-colors hidden sm:block">
            How it works
          </Link>
          <Link
            href="/check"
            className="bg-rail text-white text-sm font-medium px-4 py-1.5 rounded-full hover:bg-rail-600 transition-colors"
          >
            Check Now
          </Link>
        </div>
      </div>
    </nav>
  )
}
