'use client'
import { useState } from 'react'
import { CheckCircle, ArrowRight, RefreshCw, Flag, Armchair } from 'lucide-react'
import { classDisplayName } from '@/lib/api'

function getAdditionalSeats(allSeats, step) {
  const seen = { [step.coachNumber + ':' + step.berthNumber]: true }
  return allSeats.filter(seat => {
    const key = seat.coachNumber + ':' + seat.berthNumber
    if (seen[key]) return false
    const match = seat.segments.some(seg => !seg.occupied && seg.from === step.fromStation && seg.to === step.toStation)
    if (match) { seen[key] = true; return true }
    return false
  }).sort((a, b) => {
    const cn = a.coachNumber < b.coachNumber ? -1 : a.coachNumber > b.coachNumber ? 1 : 0
    return cn !== 0 ? cn : a.berthNumber - b.berthNumber
  })
}

export default function JourneyPaths({ paths, stationNames, allSeats }) {
  const [classFilter, setClassFilter] = useState('ALL')

  if (!paths || paths.length === 0) {
    return (
      <div className="py-12 text-center text-ink-300">
        <RefreshCw className="w-8 h-8 mx-auto mb-2 opacity-30" />
        <p className="text-sm font-500">No complete journey paths found</p>
        <p className="text-xs mt-1">Try a different date or route</p>
      </div>
    )
  }

  const classSet = {}
  paths.forEach(p => p.steps.forEach(s => { if (s.classCode) classSet[s.classCode] = true }))
  const classes = Object.keys(classSet).sort()

  const filtered = classFilter === 'ALL' ? paths : paths.filter(p =>
    p.steps.every(s => s.classCode === classFilter || getAdditionalSeats(allSeats, s).some(a => a.classCode === classFilter))
  )

  return (
    <div>
      {classes.length > 1 && (
        <div className="flex flex-wrap gap-2 mb-5">
          {['ALL', ...classes].map(cls => (
            <button key={cls} onClick={() => setClassFilter(cls)}
              className={`text-xs px-3 py-1 rounded-full border font-500 transition-all ${classFilter === cls ? 'bg-ink-800 text-white border-ink-800' : 'bg-white border-ink-100 text-ink-500 hover:border-ink-300'}`}>
              {cls === 'ALL' ? 'All classes' : classDisplayName(cls)}
            </button>
          ))}
        </div>
      )}

      <div className="space-y-4">
        {filtered.map((path, pi) => {
          const isDirect = path.totalHops === 1
          return (
            <div key={pi} className={`bg-white border rounded-3xl overflow-hidden ${isDirect ? 'border-green-200' : 'border-ink-100'}`}>
              {/* Path header */}
              <div className={`px-5 py-4 flex items-center justify-between ${isDirect ? 'bg-green-50' : 'bg-ink-50/50'}`}>
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-display font-700 text-sm ${isDirect ? 'bg-green-500 text-white' : 'bg-ink-200 text-ink-700'}`}>
                    {pi + 1}
                  </div>
                  <div>
                    <div className={`text-sm font-display font-700 ${isDirect ? 'text-green-700' : 'text-ink-700'}`}>
                      {isDirect ? '✓ Direct Journey' : `${path.totalHops}-Hop Path`}
                    </div>
                    <div className="text-xs text-ink-400">
                      {isDirect ? 'One seat for your full journey' : `Switch seats ${path.totalHops - 1} time${path.totalHops > 2 ? 's' : ''}`}
                    </div>
                  </div>
                </div>
                <div className={`text-xs font-700 uppercase tracking-wider px-3 py-1 rounded-full ${isDirect ? 'bg-green-100 text-green-700' : 'bg-ink-100 text-ink-500'}`}>
                  {isDirect ? 'Best' : `${path.totalHops} hops`}
                </div>
              </div>

              {/* Steps */}
              <div className="px-5 py-4 space-y-0">
                {path.steps.map((step, si) => {
                  const isLast = si === path.steps.length - 1
                  const additional = getAdditionalSeats(allSeats, step)

                  return (
                    <div key={si} className="relative">
                      {/* Vertical connector */}
                      {!isLast && (
                        <div className="absolute left-3.5 top-8 bottom-0 w-px bg-ink-100" />
                      )}

                      <div className="flex gap-4">
                        {/* Step indicator */}
                        <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-1 z-10 ${isLast ? 'bg-rail text-white' : 'bg-ink-100 text-ink-500'}`}>
                          {isLast ? <Flag className="w-3 h-3" /> : <span className="text-xs font-700">{si + 1}</span>}
                        </div>

                        {/* Content */}
                        <div className={`flex-1 pb-5 ${isLast ? '' : ''}`}>
                          {/* Station route */}
                          <div className="flex items-center gap-2 mb-2 flex-wrap">
                            <span className="text-xs bg-green-50 text-green-700 border border-green-100 font-mono font-600 px-2 py-0.5 rounded-lg">
                              {stationNames[step.fromStation] || step.fromStation}
                            </span>
                            <ArrowRight className="w-3 h-3 text-ink-300 shrink-0" />
                            <span className={`text-xs font-mono font-600 px-2 py-0.5 rounded-lg border ${isLast ? 'bg-rail/10 text-rail-700 border-rail/20' : 'bg-ink-50 text-ink-500 border-ink-100'}`}>
                              {stationNames[step.toStation] || step.toStation}
                            </span>
                          </div>

                          {/* Primary seat */}
                          <div className="bg-ink-50/50 border border-ink-100 rounded-xl p-3 flex items-center gap-3">
                            <div className="w-8 h-8 bg-white rounded-lg border border-ink-100 flex items-center justify-center shrink-0">
                              <span className="text-[10px] font-mono font-700 text-ink-500">{step.berthType}</span>
                            </div>
                            <div>
                              <div className="text-sm font-700 text-ink-800">Berth {step.berthNumber}</div>
                              <div className="text-xs text-ink-400 font-mono">Coach {step.coachNumber} · {classDisplayName(step.classCode)}</div>
                            </div>
                          </div>

                          {/* Additional seats (blurred teaser) */}
                          {/* {additional.length > 0 && (
                            <div className="mt-2 relative overflow-hidden rounded-xl">
                              <div className="flex gap-1.5 p-2 bg-ink-50/30 blur-[3px] pointer-events-none select-none">
                                {additional.slice(0, 4).map((a, ai) => (
                                  <div key={ai} className="bg-white border border-ink-100 rounded-lg px-2 py-1 text-center shrink-0">
                                    <div className="text-xs font-700 text-ink-600">{a.berthNumber}</div>
                                    <div className="text-[9px] text-ink-300 font-mono">{a.coachNumber}</div>
                                  </div>
                                ))}
                                {additional.length > 4 && (
                                  <div className="bg-ink-100 rounded-lg px-2 py-1 text-center shrink-0 flex items-center">
                                    <span className="text-xs text-ink-400">+{additional.length - 4}</span>
                                  </div>
                                )}
                              </div>
                              <div className="absolute inset-0 flex items-center justify-center bg-white/60 backdrop-blur-[1px]">
                                <div className="text-xs text-ink-500 font-500 flex items-center gap-1">
                                  🔒 {additional.length} more — download app
                                </div>
                              </div>
                            </div>
                          )} */}

                          {/* Instruction */}
                          {!isLast ? (
                            <div className="mt-2 flex items-center gap-1.5 text-xs text-saffron-600">
                              <RefreshCw className="w-3 h-3" />
                              Switch at {stationNames[step.toStation] || step.toStation}
                            </div>
                          ) : (
                            <div className="mt-2 flex items-center gap-1.5 text-xs text-green-600">
                              <CheckCircle className="w-3 h-3" />
                              You've reached your destination!
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
