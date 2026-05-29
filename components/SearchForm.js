// 'use client'
// import { useState, useEffect, useRef, useCallback } from 'react'
// import { Train, CalendarDays, ArrowRightLeft, ChevronDown, Clock, Search, Zap } from 'lucide-react'
// import StationModal from './StationModal'
// import { getTrainSchedule, getRecentSearches } from '@/lib/api'

// function formatShortDate(d) {
//   const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
//   return d.getDate() + ' ' + months[d.getMonth()]
// }
// function getDayName(d) {
//   return ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][d.getDay()]
// }
// function formatDate(d) {
//   return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0')
// }

// export default function SearchForm({ onSearch, loading }) {
//   const [trainNo, setTrainNo] = useState('')
//   const [trainName, setTrainName] = useState('')
//   const [trainLoading, setTrainLoading] = useState(false)
//   const [stations, setStations] = useState([])
//   const [stationNames, setStationNames] = useState({})
//   const [stationIndices, setStationIndices] = useState({})
//   const [fromCode, setFromCode] = useState('')
//   const [toCode, setToCode] = useState('')
//   const [journeyDate, setJourneyDate] = useState(formatDate(new Date()))
//   const [modalOpen, setModalOpen] = useState(null) // 'from' | 'to'
//   const [recentSearches, setRecentSearches] = useState([])
//   const fetchTimer = useRef(null)

//   const today = new Date()
//   const dates = [-1, 0, 1].map(o => { const d = new Date(today); d.setDate(today.getDate() + o); return d })

//   useEffect(() => {
//     setRecentSearches(getRecentSearches())
//   }, [])

//   const fetchSchedule = useCallback(async (num) => {
//     if (num.length !== 5) return
//     setTrainLoading(true)
//     setTrainName('')
//     setStations([])
//     setFromCode(''); setToCode('')
//     try {
//       const data = await getTrainSchedule(num)
//       if (data.trainName) setTrainName(data.trainName)
//       if (data.stationList?.length) {
//         const stns = data.stationList.map((s, i) => ({
//           stationCode: s.stationCode,
//           stationName: s.stationName || s.stationCode,
//           sno: i,
//         }))
//         const names = {}, indices = {}
//         stns.forEach((s, i) => { names[s.stationCode] = s.stationName; indices[s.stationCode] = i })
//         setStations(stns)
//         setStationNames(names)
//         setStationIndices(indices)
//       }
//     } catch (_) {}
//     finally { setTrainLoading(false) }
//   }, [])

//   const handleTrainInput = (e) => {
//     const val = e.target.value.replace(/\D/g, '').slice(0, 5)
//     setTrainNo(val)
//     if (val.length < 5) { setTrainName(''); setStations([]); setFromCode(''); setToCode('') }
//     clearTimeout(fetchTimer.current)
//     if (val.length === 5) fetchTimer.current = setTimeout(() => fetchSchedule(val), 400)
//   }

//   const swapStations = () => {
//     if (!fromCode && !toCode) return
//     const fi = stationIndices[toCode], ti = stationIndices[fromCode]
//     if (fi !== undefined && ti !== undefined && ti <= fi) return
//     setFromCode(toCode); setToCode(fromCode)
//   }

//   const handleSubmit = (e) => {
//     e.preventDefault()
//     if (!trainNo || !journeyDate || !fromCode || !toCode) return
//     onSearch({ trainNo, trainName, jDate: journeyDate, fromStn: fromCode, toStn: toCode, stationNames, stationIndices, stations })
//   }

//   const fillRecent = (r) => {
//     setTrainNo(r.trainNo)
//     fetchSchedule(r.trainNo).then(() => {
//       setTimeout(() => {
//         setFromCode(r.from); setToCode(r.to)
//       }, 1500)
//     })
//     if (r.date) setJourneyDate(r.date)
//   }

//   const disabledFromIdx = fromCode ? stationIndices[fromCode] : undefined

//   return (
//     <div className="w-full">
//       {/* Recent searches */}
//       {recentSearches.length > 0 && (
//         <div className="mb-5">
//           <p className="text-xs text-ink-300 font-500 uppercase tracking-wider mb-2">Recent</p>
//           <div className="flex flex-wrap gap-2">
//             {recentSearches.map((r, i) => (
//               <button key={i} onClick={() => fillRecent(r)}
//                 className="flex items-center gap-1.5 bg-paper border border-ink-100 hover:border-rail/40 hover:bg-rail/5 transition-all text-xs px-3 py-1.5 rounded-full group">
//                 <Clock className="w-3 h-3 text-ink-300 group-hover:text-rail/60" />
//                 <span className="font-mono font-500 text-ink-500">{r.trainNo}</span>
//                 <span className="text-ink-300">·</span>
//                 <span className="text-ink-400">{r.from} → {r.to}</span>
//               </button>
//             ))}
//           </div>
//         </div>
//       )}

//       <form onSubmit={handleSubmit} className="space-y-3">
//         {/* Train number */}
//         <div className="relative">
//           <div className="flex items-center gap-3 bg-white border border-ink-100 rounded-2xl px-4 py-3 focus-within:border-rail/50 focus-within:ring-2 focus-within:ring-rail/10 transition-all">
//             <Train className="w-5 h-5 text-rail shrink-0" />
//             <div className="flex-1">
//               <label className="text-[10px] font-500 uppercase tracking-widest text-ink-300">Train Number</label>
//               <input
//                 type="text"
//                 inputMode="numeric"
//                 value={trainNo}
//                 onChange={handleTrainInput}
//                 placeholder="e.g. 12952"
//                 required
//                 className="block w-full bg-transparent text-base font-display font-600 text-ink-800 placeholder:text-ink-200 outline-none mt-0.5"
//               />
//             </div>
//             {trainLoading && (
//               <div className="w-4 h-4 border-2 border-rail/30 border-t-rail rounded-full animate-spin shrink-0" />
//             )}
//             {trainName && !trainLoading && (
//               <div className="text-xs bg-rail/10 text-rail-700 px-2 py-0.5 rounded-full font-500 max-w-[140px] truncate shrink-0">
//                 {trainName}
//               </div>
//             )}
//           </div>
//         </div>

//         {/* From / To with swap */}
//         <div className="relative flex gap-2">
//           {/* From */}
//           <button type="button" onClick={() => stations.length && setModalOpen('from')}
//             className={`flex-1 flex items-start gap-3 bg-white border rounded-2xl px-4 py-3 text-left transition-all hover:border-rail/40 ${fromCode ? 'border-rail/30 bg-rail/5' : 'border-ink-100'} ${!stations.length ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}>
//             <div className="w-2 h-2 rounded-full bg-green-500 mt-1.5 shrink-0" />
//             <div className="flex-1 min-w-0">
//               <div className="text-[10px] font-500 uppercase tracking-widest text-ink-300">From</div>
//               {fromCode ? (
//                 <>
//                   <div className="text-sm font-600 text-ink-800 truncate">{stationNames[fromCode] || fromCode}</div>
//                   <div className="text-xs font-mono text-ink-300">{fromCode}</div>
//                 </>
//               ) : (
//                 <div className="text-sm text-ink-300 mt-0.5">
//                   {stations.length ? 'Select boarding station' : trainLoading ? 'Loading…' : 'Enter train no. first'}
//                 </div>
//               )}
//             </div>
//             <ChevronDown className="w-4 h-4 text-ink-300 mt-1 shrink-0" />
//           </button>

//           {/* Swap btn */}
//           <button type="button" onClick={swapStations}
//             className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-paper border border-ink-100 flex items-center justify-center hover:bg-rail hover:border-rail hover:text-white transition-all shadow-sm">
//             <ArrowRightLeft className="w-3.5 h-3.5 text-ink-400 hover:text-white" />
//           </button>

//           {/* To */}
//           <button type="button" onClick={() => stations.length && setModalOpen('to')}
//             className={`flex-1 flex items-start gap-3 bg-white border rounded-2xl px-4 py-3 text-left transition-all hover:border-rail/40 ${toCode ? 'border-rail/30 bg-rail/5' : 'border-ink-100'} ${!stations.length ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}>
//             <div className="w-2 h-2 rounded-full bg-red-500 mt-1.5 shrink-0" />
//             <div className="flex-1 min-w-0">
//               <div className="text-[10px] font-500 uppercase tracking-widest text-ink-300">To</div>
//               {toCode ? (
//                 <>
//                   <div className="text-sm font-600 text-ink-800 truncate">{stationNames[toCode] || toCode}</div>
//                   <div className="text-xs font-mono text-ink-300">{toCode}</div>
//                 </>
//               ) : (
//                 <div className="text-sm text-ink-300 mt-0.5">
//                   {stations.length ? 'Select destination' : '—'}
//                 </div>
//               )}
//             </div>
//             <ChevronDown className="w-4 h-4 text-ink-300 mt-1 shrink-0" />
//           </button>
//         </div>

//         {/* Date picker */}
//         <div className="bg-white border border-ink-100 rounded-2xl p-1 flex gap-1">
//           {dates.map((d, i) => {
//             const val = formatDate(d)
//             const active = journeyDate === val
//             return (
//               <button key={i} type="button" onClick={() => setJourneyDate(val)}
//                 className={`flex-1 rounded-xl py-2 flex flex-col items-center transition-all ${active ? 'bg-ink-800 text-white' : 'hover:bg-paper text-ink-600'}`}>
//                 <span className="text-[10px] font-500 uppercase tracking-wider opacity-70">{getDayName(d)}</span>
//                 <span className="text-sm font-display font-600 mt-0.5">{formatShortDate(d)}</span>
//               </button>
//             )
//           })}
//         </div>

//         {/* Submit */}
//         <button type="submit" disabled={loading || !trainNo || !fromCode || !toCode}
//           className="w-full bg-rail text-white font-display font-600 text-base py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-rail-600 disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-[0.98]">
//           {loading ? (
//             <>
//               <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
//               Searching…
//             </>
//           ) : (
//             <>
//               <Zap className="w-4 h-4" />
//               Find Vacant Seats
//             </>
//           )}
//         </button>
//       </form>

//       {/* Station modals */}
//       <StationModal
//         isOpen={modalOpen === 'from'}
//         onClose={() => setModalOpen(null)}
//         stations={stations}
//         stationNames={stationNames}
//         title="Select Boarding Station"
//         onSelect={(code) => { setFromCode(code); if (toCode && stationIndices[toCode] <= stationIndices[code]) setToCode(''); setModalOpen(null) }}
//       />
//       <StationModal
//         isOpen={modalOpen === 'to'}
//         onClose={() => setModalOpen(null)}
//         stations={stations}
//         stationNames={stationNames}
//         title="Select Destination"
//         onSelect={(code) => { setToCode(code); setModalOpen(null) }}
//         disabledBefore={fromCode ? stationIndices[fromCode] : undefined}
//       />
//     </div>
//   )
// }



'use client'
import { useState, useEffect, useCallback } from 'react'
import { useSearchParams } from 'next/navigation'
import { Train, CalendarDays, ArrowRightLeft, ChevronDown, Clock, Search, Zap } from 'lucide-react'
import StationModal from './StationModal'
import { getTrainSchedule, getRecentSearches } from '@/lib/api'

function formatShortDate(d) {
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
  return d.getDate() + ' ' + months[d.getMonth()]
}
function getDayName(d) {
  return ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][d.getDay()]
}
function formatDate(d) {
  return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0')
}

export default function SearchForm({ onSearch, loading }) {
  const searchParams = useSearchParams()
  const urlTrain = searchParams.get('train')

  const [trainNo, setTrainNo] = useState('')
  const [trainName, setTrainName] = useState('')
  const [trainLoading, setTrainLoading] = useState(false)
  const [stations, setStations] = useState([])
  const [stationNames, setStationNames] = useState({})
  const [stationIndices, setStationIndices] = useState({})
  const [fromCode, setFromCode] = useState('')
  const [toCode, setToCode] = useState('')
  const [journeyDate, setJourneyDate] = useState(formatDate(new Date()))
  const [modalOpen, setModalOpen] = useState(null)
  const [recentSearches, setRecentSearches] = useState([])

  const today = new Date()
  const dates = [-1, 0, 1].map(o => { const d = new Date(today); d.setDate(today.getDate() + o); return d })

  useEffect(() => {
    setRecentSearches(getRecentSearches())
  }, [])

  const fetchSchedule = useCallback(async (num) => {
    if (num.length !== 5) return
    setTrainLoading(true)
    setTrainName('')
    setStations([])
    setFromCode(''); setToCode('')
    try {
      const data = await getTrainSchedule(num)
      if (data.trainName) setTrainName(data.trainName)
      if (data.stationList?.length) {
        const stns = data.stationList.map((s, i) => ({
          stationCode: s.stationCode,
          stationName: s.stationName || s.stationCode,
          sno: i,
        }))
        const names = {}, indices = {}
        stns.forEach((s, i) => { names[s.stationCode] = s.stationName; indices[s.stationCode] = i })
        setStations(stns)
        setStationNames(names)
        setStationIndices(indices)
      }
    } catch (_) {}
    finally { setTrainLoading(false) }
  }, [])

  // AUTO-FETCH FROM URL
  useEffect(() => {
    if (urlTrain && urlTrain.length === 5 && urlTrain !== trainNo) {
      setTrainNo(urlTrain)
      fetchSchedule(urlTrain)
    }
  }, [urlTrain, fetchSchedule, trainNo])

  const swapStations = () => {
    if (!fromCode && !toCode) return
    const fi = stationIndices[toCode], ti = stationIndices[fromCode]
    if (fi !== undefined && ti !== undefined && ti <= fi) return
    setFromCode(toCode); setToCode(fromCode)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!trainNo || !journeyDate || !fromCode || !toCode) return
    onSearch({ trainNo, trainName, jDate: journeyDate, fromStn: fromCode, toStn: toCode, stationNames, stationIndices, stations })
  }

  const fillRecent = (r) => {
    setTrainNo(r.trainNo)
    fetchSchedule(r.trainNo).then(() => {
      setTimeout(() => {
        setFromCode(r.from); setToCode(r.to)
      }, 1500)
    })
    if (r.date) setJourneyDate(r.date)
  }

  return (
    <div className="w-full">
      {/* Recent searches */}
      {recentSearches.length > 0 && (
        <div className="mb-5">
          <p className="text-xs text-ink-300 font-500 uppercase tracking-wider mb-2">Recent</p>
          <div className="flex flex-wrap gap-2">
            {recentSearches.map((r, i) => (
              <button key={i} onClick={() => fillRecent(r)}
                className="flex items-center gap-1.5 bg-paper border border-ink-100 hover:border-rail/40 hover:bg-rail/5 transition-all text-xs px-3 py-1.5 rounded-full group">
                <Clock className="w-3 h-3 text-ink-300 group-hover:text-rail/60" />
                <span className="font-mono font-500 text-ink-500">{r.trainNo}</span>
                <span className="text-ink-300">·</span>
                <span className="text-ink-400">{r.from} → {r.to}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3">
        {/* Train number - NOW STATIC/READONLY INSTEAD OF INPUT */}
        <div className="relative">
          <div className="flex items-center gap-3 bg-white border border-ink-100 rounded-2xl px-4 py-3 opacity-90 transition-all">
            <Train className="w-5 h-5 text-rail shrink-0" />
            <div className="flex-1">
              <label className="text-[10px] font-500 uppercase tracking-widest text-ink-300">Selected Train</label>
              <div className="block w-full bg-transparent text-base font-display font-600 text-ink-800 mt-0.5">
                {trainNo || 'Loading...'}
              </div>
            </div>
            {trainLoading && (
              <div className="w-4 h-4 border-2 border-rail/30 border-t-rail rounded-full animate-spin shrink-0" />
            )}
            {trainName && !trainLoading && (
              <div className="text-xs bg-rail/10 text-rail-700 px-2 py-0.5 rounded-full font-500 max-w-[140px] truncate shrink-0">
                {trainName}
              </div>
            )}
          </div>
        </div>

        {/* From / To with swap */}
        <div className="relative flex gap-2">
          {/* From */}
          <button type="button" onClick={() => stations.length && setModalOpen('from')}
            className={`flex-1 flex items-start gap-3 bg-white border rounded-2xl px-4 py-3 text-left transition-all hover:border-rail/40 ${fromCode ? 'border-rail/30 bg-rail/5' : 'border-ink-100'} ${!stations.length ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}>
            <div className="w-2 h-2 rounded-full bg-green-500 mt-1.5 shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="text-[10px] font-500 uppercase tracking-widest text-ink-300">From</div>
              {fromCode ? (
                <>
                  <div className="text-sm font-600 text-ink-800 truncate">{stationNames[fromCode] || fromCode}</div>
                  <div className="text-xs font-mono text-ink-300">{fromCode}</div>
                </>
              ) : (
                <div className="text-sm text-ink-300 mt-0.5">
                  {stations.length ? 'Select boarding station' : trainLoading ? 'Loading…' : 'Waiting for train…'}
                </div>
              )}
            </div>
            <ChevronDown className="w-4 h-4 text-ink-300 mt-1 shrink-0" />
          </button>

          {/* Swap btn */}
          <button type="button" onClick={swapStations}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-paper border border-ink-100 flex items-center justify-center hover:bg-rail hover:border-rail hover:text-white transition-all shadow-sm">
            <ArrowRightLeft className="w-3.5 h-3.5 text-ink-400 hover:text-white" />
          </button>

          {/* To */}
          <button type="button" onClick={() => stations.length && setModalOpen('to')}
            className={`flex-1 flex items-start gap-3 bg-white border rounded-2xl px-4 py-3 text-left transition-all hover:border-rail/40 ${toCode ? 'border-rail/30 bg-rail/5' : 'border-ink-100'} ${!stations.length ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}>
            <div className="w-2 h-2 rounded-full bg-red-500 mt-1.5 shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="text-[10px] font-500 uppercase tracking-widest text-ink-300">To</div>
              {toCode ? (
                <>
                  <div className="text-sm font-600 text-ink-800 truncate">{stationNames[toCode] || toCode}</div>
                  <div className="text-xs font-mono text-ink-300">{toCode}</div>
                </>
              ) : (
                <div className="text-sm text-ink-300 mt-0.5">
                  {stations.length ? 'Select destination' : '—'}
                </div>
              )}
            </div>
            <ChevronDown className="w-4 h-4 text-ink-300 mt-1 shrink-0" />
          </button>
        </div>

        {/* Date picker */}
        <div className="bg-white border border-ink-100 rounded-2xl p-1 flex gap-1">
          {dates.map((d, i) => {
            const val = formatDate(d)
            const active = journeyDate === val
            return (
              <button key={i} type="button" onClick={() => setJourneyDate(val)}
                className={`flex-1 rounded-xl py-2 flex flex-col items-center transition-all ${active ? 'bg-ink-800 text-white' : 'hover:bg-paper text-ink-600'}`}>
                <span className="text-[10px] font-500 uppercase tracking-wider opacity-70">{getDayName(d)}</span>
                <span className="text-sm font-display font-600 mt-0.5">{formatShortDate(d)}</span>
              </button>
            )
          })}
        </div>

        {/* Submit */}
        <button type="submit" disabled={loading || !trainNo || !fromCode || !toCode}
          className="w-full bg-rail text-white font-display font-600 text-base py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-rail-600 disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-[0.98]">
          {loading ? (
            <>
              <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              Searching…
            </>
          ) : (
            <>
              <Zap className="w-4 h-4" />
              Find Vacant Seats
            </>
          )}
        </button>
      </form>

      {/* Station modals */}
      <StationModal
        isOpen={modalOpen === 'from'}
        onClose={() => setModalOpen(null)}
        stations={stations}
        stationNames={stationNames}
        title="Select Boarding Station"
        onSelect={(code) => { setFromCode(code); if (toCode && stationIndices[toCode] <= stationIndices[code]) setToCode(''); setModalOpen(null) }}
      />
      <StationModal
        isOpen={modalOpen === 'to'}
        onClose={() => setModalOpen(null)}
        stations={stations}
        stationNames={stationNames}
        title="Select Destination"
        onSelect={(code) => { setToCode(code); setModalOpen(null) }}
        disabledBefore={fromCode ? stationIndices[fromCode] : undefined}
      />
    </div>
  )
}
