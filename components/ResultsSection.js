'use client'
import { useState } from 'react'
import { Train, LayoutGrid, List, Route, CheckCircle, AlertCircle } from 'lucide-react'
import { classDisplayName } from '@/lib/api'
import CoachGrid from './CoachGrid'
import SeatsList from './SeatsList'
import JourneyPaths from './JourneyPaths'

export default function ResultsSection({ compositionData, coaches, allSeats, journeyPaths, trainNo, fromStn, toStn, stationNames }) {
  const [tab, setTab] = useState('coaches')

  const totalVacant = coaches.reduce((s, c) => s + (c.vacantBerths || 0), 0)
  const chartPrepared = (compositionData?.chartStatusResponseDto?.chartOneFlag === 1) || (coaches && coaches.length > 0)

  const tabs = [
    { id: 'coaches', label: 'Coaches', icon: LayoutGrid, count: coaches.length },
    { id: 'seats', label: 'Seats', icon: List, count: allSeats.length },
    { id: 'paths', label: 'Journey Paths', icon: Route, count: journeyPaths.length },
  ]
 console.log("Comp data",compositionData)
 console.log("Comp data chart status",compositionData.chartStatusResponseDto)
  return (
    <div className="animate-fade-in">
      {/* Result banner */}
      <div className="bg-ink-800 rounded-3xl p-5 mb-4 text-white">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Train className="w-4 h-4 text-rail-400 shrink-0" />
              <span className="text-sm font-mono font-500 text-ink-200">{trainNo}</span>
              {compositionData?.trainName && (
                <span className="text-sm text-ink-300">— {compositionData.trainName}</span>
              )}
            </div>
            <div className="text-sm text-ink-300">
              {stationNames[fromStn] || fromStn}
              <span className="mx-2 text-ink-500">→</span>
              {stationNames[toStn] || toStn}
            </div>
          </div>
          {/* <div className="text-right shrink-0">
            <div className="text-3xl font-display font-800 text-white">{totalVacant}</div>
            <div className="text-xs text-ink-400 uppercase tracking-wider">Vacant</div>
          </div> */}
        </div>
       
        {chartPrepared && (
          <div className="mt-3 pt-3 border-t border-ink-700 flex items-center gap-1.5">
            <CheckCircle className="w-3.5 h-3.5 text-green-400" />
            <span className="text-xs text-green-400 font-500">Chart Prepared</span>
          </div>
        )}
        {!chartPrepared && (
          <div className="mt-3 pt-3 border-t border-ink-700 flex items-center gap-1.5">
            <AlertCircle className="w-3.5 h-3.5 text-saffron-400" />
            <span className="text-xs text-saffron-400 font-500">Chart not yet prepared</span>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-ink-50/50 border border-ink-100 rounded-2xl p-1 mb-4">
        {tabs.map(t => {
          const Icon = t.icon
          return (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-500 transition-all ${tab === t.id ? 'bg-white text-ink-800 shadow-sm border border-ink-100' : 'text-ink-400 hover:text-ink-600'}`}>
              <Icon className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.label}</span>
              {t.count > 0 && (
                <span className={`text-[10px] font-700 rounded-full px-1.5 ${tab === t.id ? 'bg-ink-100 text-ink-600' : 'bg-ink-100 text-ink-400'}`}>
                  {t.count}
                </span>
              )}
            </button>
          )
        })}
      </div>

      {/* Tab content */}
      <div>
        {tab === 'coaches' && <CoachGrid coaches={coaches} />}
        {tab === 'seats' && <SeatsList seats={allSeats} stationNames={stationNames} />}
        {tab === 'paths' && <JourneyPaths paths={journeyPaths} stationNames={stationNames} allSeats={allSeats} />}
      </div>
    </div>
  )
}
