'use client'
import { classDisplayName } from '@/lib/api'

export default function CoachGrid({ coaches }) {
  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
      {coaches.map((c, i) => {
        const hasVac = c.vacantBerths > 0
        return (
          <div key={i} className={`coach-card rounded-xl p-3 text-center border ${hasVac ? 'bg-green-50 border-green-200' : 'bg-ink-50/50 border-ink-100'}`}>
            <div className={`text-sm font-display font-700 ${hasVac ? 'text-green-700' : 'text-ink-300'}`}>{c.coachName}</div>
            <div className="text-[10px] text-ink-300 mt-0.5">{classDisplayName(c.classCode)}</div>
            <div className={`text-base font-display font-800 mt-1 ${hasVac ? 'text-green-600' : 'text-ink-200'}`}>{c.vacantBerths}</div>
            <div className={`text-[9px] uppercase tracking-wider font-500 ${hasVac ? 'text-green-500' : 'text-ink-200'}`}>vacant</div>
          </div>
        )
      })}
    </div>
  )
}
