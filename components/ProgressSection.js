'use client'
import { Train } from 'lucide-react'

export default function ProgressSection({ progress, status, title, coachesProcessed, totalCoaches, seatsFound }) {
  return (
    <div className="bg-white border border-ink-100 rounded-3xl p-6 text-center">
      {/* Animated train icon */}
      <div className="w-16 h-16 bg-rail/10 rounded-2xl flex items-center justify-center mx-auto mb-4 relative overflow-hidden">
        <Train className="w-8 h-8 text-rail relative z-10" />
        <div className="absolute inset-0 bg-rail/5 animate-pulse-slow" />
      </div>

      <h3 className="font-display font-600 text-lg text-ink-800 mb-1">{title || 'Scanning coaches…'}</h3>
      <p className="text-sm text-ink-400 mb-5">{status}</p>

      {/* Progress bar */}
      <div className="h-2 bg-ink-50 rounded-full overflow-hidden mb-4">
        <div
          className="h-full rounded-full progress-bar"
          style={{ width: `${Math.round(progress * 100)}%` }}
        />
      </div>

      {/* Stats */}
      {totalCoaches > 0 && (
        <div className="flex justify-center gap-6 mt-4">
          <div className="text-center">
            <div className="text-xl font-display font-700 text-ink-800">{coachesProcessed}<span className="text-ink-300 text-sm">/{totalCoaches}</span></div>
            <div className="text-xs text-ink-300 mt-0.5">Coaches</div>
          </div>
          <div className="w-px bg-ink-100" />
          <div className="text-center">
            <div className="text-xl font-display font-700 text-rail">{seatsFound}</div>
            <div className="text-xs text-ink-300 mt-0.5">Seats found</div>
          </div>
        </div>
      )}
    </div>
  )
}
