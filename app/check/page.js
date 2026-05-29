// 'use client'
// import { useState, useEffect } from 'react'
// import { ArrowLeft, AlertTriangle, RefreshCw } from 'lucide-react'
// import Link from 'next/link'
// import Navbar from '@/components/Navbar'
// import SearchForm from '@/components/SearchForm'
// import ProgressSection from '@/components/ProgressSection'
// import ResultsSection from '@/components/ResultsSection'
// import {
//   getTrainComposition, processCoach, computeJourneyPaths,
//   isSearchLimitReached, incrementSearchCount, saveRecentSearch, classDisplayName
// } from '@/lib/api'

// export default function CheckPage() {
//   const [phase, setPhase] = useState('form') // form | loading | results | error
//   const [progress, setProgress] = useState(0)
//   const [progressStatus, setProgressStatus] = useState('')
//   const [progressTitle, setProgressTitle] = useState('Scanning coaches…')
//   const [coachesProcessed, setCoachesProcessed] = useState(0)
//   const [totalCoaches, setTotalCoaches] = useState(0)
//   const [seatsFound, setSeatsFound] = useState(0)
//   const [errorMsg, setErrorMsg] = useState('')
//   const [results, setResults] = useState(null)
//   const [showLimitModal, setShowLimitModal] = useState(false)
//   const [lastSearch, setLastSearch] = useState(null)

//   const loadingMessages = [
//     'Scanning coaches…', 'Checking berths…', 'Finding vacant seats…',
//     'Analyzing availability…', 'Almost there…'
//   ]
//   let msgIdx = 0, msgTimer = null

//   const startMsgCycle = () => {
//     msgIdx = 0
//     setProgressTitle(loadingMessages[0])
//     msgTimer = setInterval(() => {
//       msgIdx = (msgIdx + 1) % loadingMessages.length
//       setProgressTitle(loadingMessages[msgIdx])
//     }, 2500)
//   }
//   const stopMsgCycle = () => { clearInterval(msgTimer) }

//   const handleSearch = async (params) => {
//     if (isSearchLimitReached()) { setShowLimitModal(true); return }

//     const { trainNo, trainName, jDate, fromStn, toStn, stationNames, stationIndices } = params
//     setLastSearch(params)
//     incrementSearchCount()
//     saveRecentSearch(trainNo, trainName, jDate, fromStn, toStn)

//     setPhase('loading')
//     setProgress(0)
//     setCoachesProcessed(0)
//     setTotalCoaches(0)
//     setSeatsFound(0)
//     startMsgCycle()

//     try {
//       setProgressStatus('Fetching train composition…')
//       setProgress(0.1)
//       const compositionData = await getTrainComposition(trainNo, jDate, fromStn)
//       if (compositionData.error) throw new Error(compositionData.error)

//       const coaches = compositionData.cdd || []
//       if (coaches.length === 0) throw new Error('No coaches found. Chart may not be prepared yet.')

//       const trainSource = compositionData.from || fromStn
//       setTotalCoaches(coaches.length)
//       setProgress(0.2)
//       setProgressStatus('Analyzing coaches…')

//       const userFromIdx = stationIndices[fromStn]
//       const userToIdx = stationIndices[toStn]

//       let allSeats = []
//       const batchSize = 5

//       for (let i = 0; i < coaches.length; i += batchSize) {
//         const batch = coaches.slice(i, i + batchSize)
//         const batchResults = await Promise.allSettled(
//           batch.map(coach => processCoach(coach, trainNo, fromStn, trainSource, jDate, stationIndices, userFromIdx, userToIdx, fromStn, toStn))
//         )
//         batchResults.forEach(r => { if (r.status === 'fulfilled' && r.value) allSeats = allSeats.concat(r.value) })
//         const processed = Math.min(i + batchSize, coaches.length)
//         setCoachesProcessed(processed)
//         setSeatsFound(allSeats.length)
//         setProgress(0.2 + 0.65 * (processed / coaches.length))
//         setProgressStatus(`Processed ${processed}/${coaches.length} coaches`)
//       }

//       setProgress(0.88)
//       setProgressStatus('Computing journey paths…')
//       const journeyPaths = computeJourneyPaths(allSeats, stationIndices, userFromIdx, userToIdx)

//       stopMsgCycle()
//       setProgressTitle('Done!')
//       setProgress(1)

//       setTimeout(() => {
//         setResults({ compositionData, coaches, allSeats, journeyPaths, trainNo, fromStn, toStn, stationNames })
//         setPhase('results')
//       }, 400)
//     } catch (err) {
//       stopMsgCycle()
//       setErrorMsg(err.message || 'An unexpected error occurred.')
//       setPhase('error')
//     }
//   }

//   return (
//     <div className="min-h-screen bg-cream">
//       <Navbar />
//       <div className="max-w-xl mx-auto px-4 pt-20 pb-16">
//         {/* Back link */}
//         <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-ink-400 hover:text-ink-700 transition-colors mb-6">
//           <ArrowLeft className="w-3.5 h-3.5" />
//           Back to home
//         </Link>

//         <div className="mb-6">
//           <h1 className="font-display font-800 text-2xl text-ink-800">Check Vacancy</h1>
//           <p className="text-sm text-ink-400 mt-1">Enter your train details to find vacant berths</p>
//         </div>

//         {/* Form is always visible at top */}
//         {phase === 'form' && (
//           <SearchForm onSearch={handleSearch} loading={false} />
//         )}

//         {phase === 'loading' && (
//           <>
//             <SearchForm onSearch={handleSearch} loading={true} />
//             <div className="mt-4">
//               <ProgressSection
//                 progress={progress}
//                 status={progressStatus}
//                 title={progressTitle}
//                 coachesProcessed={coachesProcessed}
//                 totalCoaches={totalCoaches}
//                 seatsFound={seatsFound}
//               />
//             </div>
//           </>
//         )}

//         {phase === 'error' && (
//           <>
//             <SearchForm onSearch={handleSearch} loading={false} />
//             <div className="mt-4 bg-white border border-red-100 rounded-3xl p-6 text-center">
//               <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-3">
//                 <AlertTriangle className="w-6 h-6 text-red-500" />
//               </div>
//               <h3 className="font-display font-700 text-base text-ink-800 mb-1">Something went wrong</h3>
//               <p className="text-sm text-ink-400 mb-4">{errorMsg}</p>
//               <button
//                 onClick={() => lastSearch && handleSearch(lastSearch)}
//                 className="inline-flex items-center gap-2 bg-ink-800 text-white text-sm font-500 px-4 py-2 rounded-xl hover:bg-ink-700 transition-colors"
//               >
//                 <RefreshCw className="w-3.5 h-3.5" />
//                 Try again
//               </button>
//             </div>
//           </>
//         )}

//         {phase === 'results' && results && (
//           <>
//             <SearchForm onSearch={handleSearch} loading={false} />
//             <div className="mt-4">
//               <ResultsSection {...results} />
//             </div>
//           </>
//         )}
//       </div>

//       {/* Search limit modal */}
//       {showLimitModal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
//           <div className="absolute inset-0 bg-ink-800/60 backdrop-blur-sm" onClick={() => setShowLimitModal(false)} />
//           <div className="relative bg-cream rounded-3xl p-6 max-w-sm w-full shadow-2xl animate-slide-up text-center">
//             <div className="w-14 h-14 bg-saffron-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
//               <span className="text-2xl">🚂</span>
//             </div>
//             <h3 className="font-display font-700 text-lg text-ink-800 mb-2">Daily limit reached</h3>
//             <p className="text-sm text-ink-400 mb-5">You've used your 3 free daily searches. Come back tomorrow or download our app for unlimited access.</p>
//             <button
//               onClick={() => setShowLimitModal(false)}
//               className="w-full bg-ink-800 text-white font-500 py-3 rounded-2xl hover:bg-ink-700 transition-colors text-sm"
//             >
//               Got it
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }

'use client'
import { useState, Suspense } from 'react'
import { ArrowLeft, AlertTriangle, RefreshCw } from 'lucide-react'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import SearchForm from '@/components/SearchForm'
import ProgressSection from '@/components/ProgressSection'
import ResultsSection from '@/components/ResultsSection'
import {
  getTrainComposition, processCoach, computeJourneyPaths,
  isSearchLimitReached, incrementSearchCount, saveRecentSearch
} from '@/lib/api'

// Simple loading skeleton while URL reads
const FormSkeleton = () => <div className="h-64 bg-white rounded-3xl border border-ink-100 animate-pulse" />

export default function CheckPage() {
  const [phase, setPhase] = useState('form') // form | loading | results | error
  const [progress, setProgress] = useState(0)
  const [progressStatus, setProgressStatus] = useState('')
  const [progressTitle, setProgressTitle] = useState('Scanning coaches…')
  const [coachesProcessed, setCoachesProcessed] = useState(0)
  const [totalCoaches, setTotalCoaches] = useState(0)
  const [seatsFound, setSeatsFound] = useState(0)
  const [errorMsg, setErrorMsg] = useState('')
  const [results, setResults] = useState(null)
  const [showLimitModal, setShowLimitModal] = useState(false)
  const [lastSearch, setLastSearch] = useState(null)

  const loadingMessages = [
    'Scanning coaches…', 'Checking berths…', 'Finding vacant seats…',
    'Analyzing availability…', 'Almost there…'
  ]
  let msgIdx = 0, msgTimer = null

  const startMsgCycle = () => {
    msgIdx = 0
    setProgressTitle(loadingMessages[0])
    msgTimer = setInterval(() => {
      msgIdx = (msgIdx + 1) % loadingMessages.length
      setProgressTitle(loadingMessages[msgIdx])
    }, 2500)
  }
  const stopMsgCycle = () => { clearInterval(msgTimer) }

  const handleSearch = async (params) => {
    if (isSearchLimitReached()) { setShowLimitModal(true); return }

    const { trainNo, trainName, jDate, fromStn, toStn, stationNames, stationIndices } = params
    setLastSearch(params)
    incrementSearchCount()
    saveRecentSearch(trainNo, trainName, jDate, fromStn, toStn)

    setPhase('loading')
    setProgress(0)
    setCoachesProcessed(0)
    setTotalCoaches(0)
    setSeatsFound(0)
    startMsgCycle()

    try {
      setProgressStatus('Fetching train composition…')
      setProgress(0.1)
      const compositionData = await getTrainComposition(trainNo, jDate, fromStn)
      if (compositionData.error) throw new Error(compositionData.error)

      const coaches = compositionData.cdd || []
      if (coaches.length === 0) throw new Error('No coaches found. Chart may not be prepared yet.')

      const trainSource = compositionData.from || fromStn
      setTotalCoaches(coaches.length)
      setProgress(0.2)
      setProgressStatus('Analyzing coaches…')

      const userFromIdx = stationIndices[fromStn]
      const userToIdx = stationIndices[toStn]

      let allSeats = []
      const batchSize = 5

      for (let i = 0; i < coaches.length; i += batchSize) {
        const batch = coaches.slice(i, i + batchSize)
        const batchResults = await Promise.allSettled(
          batch.map(coach => processCoach(coach, trainNo, fromStn, trainSource, jDate, stationIndices, userFromIdx, userToIdx, fromStn, toStn))
        )
        batchResults.forEach(r => { if (r.status === 'fulfilled' && r.value) allSeats = allSeats.concat(r.value) })
        const processed = Math.min(i + batchSize, coaches.length)
        setCoachesProcessed(processed)
        setSeatsFound(allSeats.length)
        setProgress(0.2 + 0.65 * (processed / coaches.length))
        setProgressStatus(`Processed ${processed}/${coaches.length} coaches`)
      }

      setProgress(0.88)
      setProgressStatus('Computing journey paths…')
      const journeyPaths = computeJourneyPaths(allSeats, stationIndices, userFromIdx, userToIdx)

      stopMsgCycle()
      setProgressTitle('Done!')
      setProgress(1)

      setTimeout(() => {
        setResults({ compositionData, coaches, allSeats, journeyPaths, trainNo, fromStn, toStn, stationNames })
        setPhase('results')
      }, 400)
    } catch (err) {
      stopMsgCycle()
      setErrorMsg(err.message || 'An unexpected error occurred.')
      setPhase('error')
    }
  }

  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <div className="max-w-xl mx-auto px-4 pt-20 pb-16">
        {/* Back link */}
        <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-ink-400 hover:text-ink-700 transition-colors mb-6">
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to home
        </Link>

        <div className="mb-6">
          <h1 className="font-display font-800 text-2xl text-ink-800">Check Vacancy</h1>
          <p className="text-sm text-ink-400 mt-1">Enter your train details to find vacant berths</p>
        </div>

        {/* THE FIX: We wrap the whole thing in Suspense, and render SearchForm EXACTLY ONCE */}
        <Suspense fallback={<FormSkeleton />}>
          
          {/* Always render the form so it never loses state */}
          <SearchForm onSearch={handleSearch} loading={phase === 'loading'} />

          {/* Render the Progress Section only when loading */}
          {phase === 'loading' && (
            <div className="mt-4">
              <ProgressSection
                progress={progress}
                status={progressStatus}
                title={progressTitle}
                coachesProcessed={coachesProcessed}
                totalCoaches={totalCoaches}
                seatsFound={seatsFound}
              />
            </div>
          )}

          {/* Render Error Box only on error */}
          {phase === 'error' && (
            <div className="mt-4 bg-white border border-red-100 rounded-3xl p-6 text-center">
              <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <AlertTriangle className="w-6 h-6 text-red-500" />
              </div>
              <h3 className="font-display font-700 text-base text-ink-800 mb-1">Something went wrong</h3>
              <p className="text-sm text-ink-400 mb-4">{errorMsg}</p>
              <button
                onClick={() => lastSearch && handleSearch(lastSearch)}
                className="inline-flex items-center gap-2 bg-ink-800 text-white text-sm font-500 px-4 py-2 rounded-xl hover:bg-ink-700 transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Try again
              </button>
            </div>
          )}

          {/* Render Results only on success */}
          {phase === 'results' && results && (
            <div className="mt-4">
              <ResultsSection {...results} />
            </div>
          )}

        </Suspense>
      </div>

      {/* Search limit modal */}
      {showLimitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-ink-800/60 backdrop-blur-sm" onClick={() => setShowLimitModal(false)} />
          <div className="relative bg-cream rounded-3xl p-6 max-w-sm w-full shadow-2xl animate-slide-up text-center">
            <div className="w-14 h-14 bg-saffron-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🚂</span>
            </div>
            <h3 className="font-display font-700 text-lg text-ink-800 mb-2">Daily limit reached</h3>
            <p className="text-sm text-ink-400 mb-5">You've used your 3 free daily searches. Come back tomorrow or download our app for unlimited access.</p>
            <button
              onClick={() => setShowLimitModal(false)}
              className="w-full bg-ink-800 text-white font-500 py-3 rounded-2xl hover:bg-ink-700 transition-colors text-sm"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </div>
  )
}