'use client'
import { X, Search, MapPin } from 'lucide-react'
import { useState, useEffect, useRef } from 'react'

export default function StationModal({ isOpen, onClose, stations, stationNames, title, onSelect, disabledBefore }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      setQuery('')
      setTimeout(() => inputRef.current?.focus(), 300)
    }
  }, [isOpen])

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose() }
    if (isOpen) document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [isOpen, onClose])

  const filtered = stations.filter(s => {
    if (!query) return true
    const q = query.toLowerCase()
    return s.stationCode.toLowerCase().includes(q) || s.stationName.toLowerCase().includes(q)
  })

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-ink-800/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full sm:max-w-md bg-cream rounded-t-3xl sm:rounded-2xl shadow-2xl flex flex-col max-h-[85vh] animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-5 pb-3 border-b border-ink-100">
          <div>
            <div className="w-10 h-1 bg-ink-200 rounded-full mx-auto mb-4 sm:hidden" />
            <h3 className="font-display font-600 text-base text-ink-800">{title}</h3>
            <p className="text-xs text-ink-300 mt-0.5">{stations.length} stations on this route</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-ink-50 flex items-center justify-center hover:bg-ink-100 transition-colors">
            <X className="w-4 h-4 text-ink-400" />
          </button>
        </div>

        {/* Search */}
        <div className="px-4 py-3">
          <div className="flex items-center gap-2 bg-paper border border-ink-100 rounded-xl px-3 py-2">
            <Search className="w-4 h-4 text-ink-300 shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search station name or code..."
              className="flex-1 bg-transparent text-sm text-ink-800 placeholder:text-ink-300 outline-none"
            />
          </div>
        </div>

        {/* List */}
        <div className="overflow-y-auto flex-1 px-2 pb-4">
          {filtered.length === 0 ? (
            <div className="py-12 text-center">
              <MapPin className="w-8 h-8 text-ink-200 mx-auto mb-2" />
              <p className="text-sm text-ink-400">No stations match "{query}"</p>
            </div>
          ) : filtered.map((s, i) => {
            const isDisabled = disabledBefore !== undefined && s.sno <= disabledBefore
            return (
              <button
                key={s.stationCode}
                onClick={() => !isDisabled && onSelect(s.stationCode)}
                disabled={isDisabled}
                className={`station-item w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left ${
                  isDisabled ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer hover:bg-paper'
                }`}
              >
                <div className="w-8 h-8 rounded-lg bg-rail/10 flex items-center justify-center shrink-0">
                  <span className="text-[10px] font-mono font-500 text-rail-600">{s.sno + 1}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-500 text-ink-800 truncate">{s.stationName}</div>
                  <div className="text-xs text-ink-300 font-mono">{s.stationCode}</div>
                </div>
                <div className="text-xs font-mono font-500 text-ink-200 shrink-0">{s.stationCode}</div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
