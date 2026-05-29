'use client'
import { useState } from 'react'
import { CheckCircle, Clock, Filter, SlidersHorizontal } from 'lucide-react'
import { classDisplayName } from '@/lib/api'

function BerthBadge({ type }) {
  const colors = {
    LB: 'bg-blue-100 text-blue-700', MB: 'bg-purple-100 text-purple-700',
    UB: 'bg-orange-100 text-orange-700', SL: 'bg-teal-100 text-teal-700',
    SU: 'bg-pink-100 text-pink-700',
  }
  const labels = { LB:'Lower', MB:'Middle', UB:'Upper', SL:'Side Lower', SU:'Side Upper' }
  const c = colors[type] || 'bg-ink-100 text-ink-500'
  return <span className={`text-[10px] font-700 uppercase tracking-wider px-2 py-0.5 rounded-md ${c}`}>{labels[type] || type}</span>
}

export default function SeatsList({ seats, stationNames }) {
  const [activeClass, setActiveClass] = useState('ALL')
  const [vacantOnly, setVacantOnly] = useState(false)

  const classes = [...new Set(seats.map(s => s.classCode))].sort()
  const filtered = seats
    .filter(s => activeClass === 'ALL' || s.classCode === activeClass)
    .filter(s => !vacantOnly || s.isFullyVacant)
    .sort((a, b) => {
      if (a.isFullyVacant !== b.isFullyVacant) return a.isFullyVacant ? -1 : 1
      const cn = a.coachNumber < b.coachNumber ? -1 : a.coachNumber > b.coachNumber ? 1 : 0
      return cn !== 0 ? cn : a.berthNumber - b.berthNumber
    })

  const vacantCount = seats.filter(s => s.isFullyVacant).length

  return (
    <div>
      {/* Stats bar */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="text-center">
            <span className="text-xl font-display font-700 text-ink-800">{seats.length}</span>
            <span className="text-xs text-ink-300 ml-1">total</span>
          </div>
          <div className="w-px h-6 bg-ink-100" />
          <div className="text-center">
            <span className="text-xl font-display font-700 text-green-600">{vacantCount}</span>
            <span className="text-xs text-ink-300 ml-1">vacant</span>
          </div>
          <div className="w-px h-6 bg-ink-100" />
          <div className="text-center">
            <span className="text-xl font-display font-700 text-saffron-500">{seats.length - vacantCount}</span>
            <span className="text-xs text-ink-300 ml-1">partial</span>
          </div>
        </div>
        <button
          onClick={() => setVacantOnly(v => !v)}
          className={`flex items-center gap-1.5 text-xs font-500 px-3 py-1.5 rounded-full border transition-all ${vacantOnly ? 'bg-rail text-white border-rail' : 'bg-white border-ink-100 text-ink-500 hover:border-rail/40'}`}
        >
          <Filter className="w-3 h-3" />
          {vacantOnly ? 'Vacant only' : 'All seats'}
        </button>
      </div>

      {/* Class filter chips */}
      {classes.length > 1 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {['ALL', ...classes].map(cls => (
            <button key={cls} onClick={() => setActiveClass(cls)}
              className={`text-xs px-3 py-1 rounded-full border font-500 transition-all ${activeClass === cls ? 'bg-ink-800 text-white border-ink-800' : 'bg-white border-ink-100 text-ink-500 hover:border-ink-300'}`}>
              {cls === 'ALL' ? 'All classes' : classDisplayName(cls)}
            </button>
          ))}
        </div>
      )}

      {/* Seats grid */}
      {filtered.length === 0 ? (
        <div className="py-12 text-center text-ink-300">
          <SlidersHorizontal className="w-8 h-8 mx-auto mb-2 opacity-30" />
          <p className="text-sm">No seats match the current filter</p>
        </div>
      ) : (
        <div className="space-y-2 stagger-children">
          {filtered.map((s, i) => {
            const isVac = s.isFullyVacant
            const vacantSegs = s.segments.filter(seg => !seg.occupied)
            return (
              <div key={i} className={`seat-card bg-white border rounded-2xl p-4 ${isVac ? 'border-green-200' : 'border-ink-100'}`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${isVac ? 'bg-green-50' : 'bg-ink-50'}`}>
                      <span className="text-xs font-mono font-700 text-ink-500">{s.berthType}</span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-display font-700 text-ink-800">Berth {s.berthNumber}</span>
                        <BerthBadge type={s.berthType} />
                        {s.cabinCoupe && (
                          <span className="text-[10px] bg-saffron-50 text-saffron-700 font-500 px-2 py-0.5 rounded-md">
                            Cabin {s.cabinCoupeNameNo || s.cabinCoupe}
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-ink-400 mt-0.5 font-mono">
                        Coach {s.coachNumber} · {classDisplayName(s.classCode)}
                      </div>
                    </div>
                  </div>
                  <div className={`flex items-center gap-1 text-xs font-500 shrink-0 ${isVac ? 'text-green-600' : 'text-saffron-600'}`}>
                    {isVac ? <CheckCircle className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
                    {isVac ? 'Vacant' : 'Partial'}
                  </div>
                </div>

                {/* Vacant segments */}
                {vacantSegs.length > 0 && !isVac && (
                  <div className="mt-3 pt-3 border-t border-ink-50">
                    <div className="text-[10px] uppercase tracking-wider text-ink-300 font-500 mb-1.5">Empty segments</div>
                    <div className="flex flex-wrap gap-1.5">
                      {vacantSegs.map((seg, j) => (
                        <span key={j} className="text-xs bg-saffron-50 text-saffron-700 border border-saffron-100 px-2 py-0.5 rounded-full">
                          {stationNames[seg.from] || seg.from} → {stationNames[seg.to] || seg.to}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
