const IRCTC_BASE = 'https://www.irctc.co.in'
// const API_BASE = ''

async function irctcFetch(url, options = {}) {
  const res = await fetch(url, {
    ...options,
    headers: {
      accept: 'application/json, text/plain, */*',
      bmirak: 'webbm',
      greq: Date.now().toString(),
      ...(options.headers || {}),
    },
  })
  // console.log(res)
  if (!res.ok) throw new Error('IRCTC returned ' + res.status)
  const data = await res.json()

console.log(data)

return data
}

async function apiFetch(endpoint, options = {}) {
  const res = await fetch(API_BASE + endpoint, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
  })
  // console.log(res)
  if (!res.ok) {
    let msg = res.statusText
    try { const j = await res.json(); msg = j.error || msg } catch (_) {}
    throw new Error(msg)
  }
  const data = await res.json()

console.log(data)

return data
}

export async function getTrainSchedule(trainNumber) {
  try {
    return await irctcFetch(
      `${IRCTC_BASE}/eticketing/protected/mapps1/trnscheduleenquiry/${encodeURIComponent(trainNumber)}`
    )
  } catch (_) {
    return apiFetch(`/schedule/${encodeURIComponent(trainNumber)}`)
  }
}

export async function getTrainComposition(trainNo, jDate, boardingStation) {
  try {
    return await irctcFetch(`${IRCTC_BASE}/online-charts/api/trainComposition`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ trainNo, jDate, boardingStation }),
    })
  } catch (_) {
    return apiFetch('/trainComposition', {
      method: 'POST',
      body: JSON.stringify({ trainNo, jDate, boardingStation }),
    })
  }
}

export async function getCoachComposition(payload) {
  try {
    return await irctcFetch(`${IRCTC_BASE}/online-charts/api/coachComposition`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload),
    })
  } catch (_) {
    return apiFetch('/coachComposition', {
      method: 'POST',
      body: JSON.stringify(payload),
    })
  }
}

export function classDisplayName(code) {
  const map = { '1A':'First AC','HA':'First AC','2A':'Second AC','3A':'Third AC','3E':'3E AC','SL':'Sleeper','CC':'Chair Car','2S':'Second Sitting','EA':'Exec. AC' }
  return map[code] || code
}

export function berthTypeName(code) {
  const map = { LB:'Lower',MB:'Middle',UB:'Upper',SL:'Side Lower',SU:'Side Upper',LB1:'Lower',UB1:'Upper',CB:'Cabin',CP:'Coupe' }
  return map[code] || code
}

export async function processCoach(coach, trainNo, fromStn, trainSource, jDate, stationIdxMap, userFromIdx, userToIdx, userFrom, userTo) {
  const coachDetail = await getCoachComposition({
    trainNo, boardingStation: fromStn, remoteStation: fromStn,
    trainSourceStation: trainSource, jDate, coach: coach.coachName, cls: coach.classCode,
  })
  console.log("COACH DETAIL", coachDetail)
  const seats = []
  const berthList = coachDetail.bdd || []
  berthList.forEach(berth => {
    const segments = (berth.bsd || []).map(split => ({
      from: split.from, to: split.to, occupied: split.occupancy, quota: split.quota,
    }))
    let isSeatOccupiedForUser = false
    let vacantFromStation = null
    ;(berth.bsd || []).forEach(split => {
      if (split.occupancy) {
        const sFromIdx = stationIdxMap[split.from]
        const sToIdx = stationIdxMap[split.to]
        if (sFromIdx !== undefined && sToIdx !== undefined && sFromIdx < userToIdx && sToIdx > userFromIdx) {
          isSeatOccupiedForUser = true
          vacantFromStation = split.to
        }
      }
    })
    if (!vacantFromStation) {
      ;(berth.bsd || []).some(split => {
        if (!split.occupancy) {
          const sFromIdx = stationIdxMap[split.from]
          if (sFromIdx !== undefined && sFromIdx >= userFromIdx) {
            vacantFromStation = split.from
            return true
          }
        }
        return false
      })
    }
    seats.push({
      coachNumber: coach.coachName, classCode: coach.classCode,
      berthNumber: berth.berthNo, berthType: berth.berthCode,
      cabinCoupe: berth.cabinCoupe || null, cabinCoupeNameNo: berth.cabinCoupeNameNo || null,
      vacantRange: isSeatOccupiedForUser ? 'Available after ' + (vacantFromStation || 'N/A') : userFrom + ' → ' + userTo,
      isFullyVacant: !isSeatOccupiedForUser, segments, vacantFromStation,
    })
  })
  return seats
}

// export function computeJourneyPaths(allSeats, stationIdxMap, userFromIdx, userToIdx) {
//   const targetPaths = 5, maxSearchResults = 15, maxBranchPerStep = 8, maxHopsGuard = 8
//   if (allSeats.length === 0) return []
//   const indexToStation = {}
//   Object.keys(stationIdxMap).forEach(code => { indexToStation[stationIdxMap[code]] = code })

//   const uniqueSegmentByRange = {}
//   allSeats.forEach(seat => {
//     seat.segments.forEach(seg => {
//       if (seg.occupied) return
//       const fromIdx = stationIdxMap[seg.from], toIdx = stationIdxMap[seg.to]
//       if (fromIdx === undefined || toIdx === undefined) return
//       if (!(fromIdx < userToIdx && toIdx > userFromIdx)) return
//       const rangeKey = fromIdx + '-' + toIdx
//       const existing = uniqueSegmentByRange[rangeKey]
//       if (!existing || compareSeat(seat, existing.seat) < 0) {
//         uniqueSegmentByRange[rangeKey] = { fromStation: seg.from, toStation: seg.to, fromIdx, toIdx, seat }
//       }
//     })
//   })
//   const uniqueSegments = Object.values(uniqueSegmentByRange)
//   uniqueSegments.sort((a, b) => a.fromIdx !== b.fromIdx ? a.fromIdx - b.fromIdx : b.toIdx - a.toIdx)

//   const segmentsCoveringIdx = {}
//   for (let idx = userFromIdx; idx < userToIdx; idx++) {
//     segmentsCoveringIdx[idx] = uniqueSegments.filter(s => s.fromIdx <= idx && s.toIdx > idx).sort((a, b) => b.toIdx - a.toIdx)
//   }

//   const allCandidatePaths = [], seenSeatPaths = {}
//   function findPaths(currentIdx, currentPath, usedSeatKeys) {
//     if (allCandidatePaths.length >= maxSearchResults) return
//     if (currentPath.length > maxHopsGuard) return
//     if (currentIdx >= userToIdx) {
//       const pathKey = currentPath.map(s => s.coachNumber + ':' + s.berthNumber).join('|')
//       if (!seenSeatPaths[pathKey]) {
//         seenSeatPaths[pathKey] = true
//         allCandidatePaths.push({ steps: currentPath.slice(), totalHops: currentPath.length })
//       }
//       return
//     }
//     const candidates = segmentsCoveringIdx[currentIdx] || []
//     let explored = 0
//     for (let c = 0; c < candidates.length; c++) {
//       if (explored >= maxBranchPerStep) break
//       const segment = candidates[c]
//       const seatKey = segment.seat.coachNumber + ':' + segment.seat.berthNumber
//       if (usedSeatKeys[seatKey]) continue
//       explored++
//       const step = {
//         fromStation: indexToStation[currentIdx] || segment.fromStation,
//         toStation: segment.toStation,
//         coachNumber: segment.seat.coachNumber, berthNumber: segment.seat.berthNumber,
//         berthType: segment.seat.berthType, cabinCoupeNameNo: segment.seat.cabinCoupeNameNo,
//         classCode: segment.seat.classCode || '',
//       }
//       currentPath.push(step); usedSeatKeys[seatKey] = true
//       findPaths(segment.toIdx, currentPath, usedSeatKeys)
//       delete usedSeatKeys[seatKey]; currentPath.pop()
//     }
//   }
//   findPaths(userFromIdx, [], {})
//   allCandidatePaths.sort((a, b) => a.totalHops - b.totalHops)
//   const uniqueRoutes = [], seenRouteSeqs = {}
//   allCandidatePaths.forEach(path => {
//     const routeKey = path.steps.map(s => s.fromStation + '->' + s.toStation).join('|')
//     if (!seenRouteSeqs[routeKey]) { seenRouteSeqs[routeKey] = true; uniqueRoutes.push(path) }
//   })
//   return uniqueRoutes.slice(0, targetPaths)
// }
export function computeJourneyPaths(allSeats, stationIdxMap, userFromIdx, userToIdx) {
  const targetPaths = 5;
  const maxHopsGuard = 4; // Lowered to 4, nobody wants to hop 8 times!
  if (allSeats.length === 0) return [];

  const indexToStation = {};
  Object.keys(stationIdxMap).forEach(code => { 
    indexToStation[stationIdxMap[code]] = code; 
  });

  const directSeats = [];
  const cleanSegments = [];

  // ==========================================
  // STEP 1: Sort seats into "Direct" and "Scraps"
  // ==========================================
  allSeats.forEach(seat => {
    // Check if this seat is a perfect direct seat
    let isDirect = false;
    seat.segments.forEach(seg => {
      if (!seg.occupied) {
        const fromIdx = stationIdxMap[seg.from];
        const toIdx = stationIdxMap[seg.to];
        if (fromIdx !== undefined && toIdx !== undefined) {
          if (fromIdx <= userFromIdx && toIdx >= userToIdx) {
            isDirect = true;
            // Format it to match the expected 'step' output
            // FIX: Match the exact structure the DFS uses, including indices and raw station codes
            directSeats.push({
              steps: [{
                fromStation: indexToStation[userFromIdx] || indexToStation[fromIdx],
                toStation: indexToStation[userToIdx] || indexToStation[toIdx],
                fromIdx: userFromIdx, // ADDED THIS
                toIdx: userToIdx,     // ADDED THIS
                coachNumber: seat.coachNumber,
                berthNumber: seat.berthNumber,
                berthType: seat.berthType,
                cabinCoupeNameNo: seat.cabinCoupeNameNo,
                classCode: seat.classCode || '',
              }],
              totalHops: 1
            });
          }
        }
      }
    });

    // STEP 2: Only add to the DFS pool if it is NOT a direct seat.
    // This fixes the bug where the DFS steals a direct seat for a hop.
    if (!isDirect) {
      seat.segments.forEach(seg => {
        if (!seg.occupied) {
          const fromIdx = stationIdxMap[seg.from];
          const toIdx = stationIdxMap[seg.to];
          if (fromIdx !== undefined && toIdx !== undefined) {
            if (fromIdx < userToIdx && toIdx > userFromIdx) {
               cleanSegments.push({ 
                 ...seat, 
                 fromStation: seg.from, 
                 toStation: seg.to, 
                 fromIdx, 
                 toIdx 
               });
            }
          }
        }
      });
    }
  });

  // If we already have 5 direct seats, we don't even need to run the DFS!
  if (directSeats.length >= targetPaths) {
    return directSeats.slice(0, targetPaths);
  }

  // ==========================================
  // STEP 3: Run DFS ONLY on the Scraps
  // ==========================================
  const hopPaths = [];
  const seenPathSignatures = new Set();
  const maxPathsNeeded = targetPaths - directSeats.length; // E.g., if 3 direct, we only need 2 hops

  const dive = (currentIdx, currentPath, usedSeats, depthLimit) => {
    if (hopPaths.length >= maxPathsNeeded || currentPath.length > depthLimit) return;

    if (currentIdx >= userToIdx) {
      const signature = currentPath.map(s => `${s.coachNumber}-${s.berthNumber}`).join('|');
      if (!seenPathSignatures.has(signature)) {
        seenPathSignatures.add(signature);
        
        // Format the path to match the output schema
        const formattedSteps = currentPath.map(seg => ({
          fromStation: indexToStation[seg.fromIdx] || seg.fromStation,
          toStation: indexToStation[seg.toIdx] || seg.toStation,
          coachNumber: seg.coachNumber,
          berthNumber: seg.berthNumber,
          berthType: seg.berthType,
          cabinCoupeNameNo: seg.cabinCoupeNameNo,
          classCode: seg.classCode || '',
        }));

        hopPaths.push({ steps: formattedSteps, totalHops: formattedSteps.length });
      }
      return;
    }

    const connections = cleanSegments.filter(seg => seg.fromIdx <= currentIdx && seg.toIdx > currentIdx);
    
    // Simple deduplication for the DFS branch
    const uniqueConnections = [];
    const seenCoachBerth = new Set();
    connections.forEach(seg => {
       const key = `${seg.coachNumber}-${seg.berthNumber}`;
       if(!seenCoachBerth.has(key)) {
           seenCoachBerth.add(key);
           uniqueConnections.push(seg);
       }
    });

    for (let i = 0; i < Math.min(uniqueConnections.length, 8); i++) {
      const nextSeg = uniqueConnections[i];
      const seatKey = `${nextSeg.coachNumber}-${nextSeg.berthNumber}`;

      if (!usedSeats.has(seatKey)) {
        usedSeats.add(seatKey);
        currentPath.push(nextSeg);
        dive(nextSeg.toIdx, currentPath, usedSeats, depthLimit);
        currentPath.pop();
        usedSeats.delete(seatKey);
      }
    }
  };

  // Iterative Deepening to find 2-hops first, then 3-hops, etc.
  for (let currentMaxHops = 2; currentMaxHops <= maxHopsGuard; currentMaxHops++) {
    if (hopPaths.length >= maxPathsNeeded) break;
    dive(userFromIdx, [], new Set(), currentMaxHops);
  }

  // ==========================================
  // STEP 4: Merge the Leaderboard
  // ==========================================
  // Direct seats naturally go first, followed by the best hops
  const finalLeaderboard = [...directSeats, ...hopPaths];
  
  // Return exactly the top 5
  return finalLeaderboard.slice(0, targetPaths);
}

function compareSeat(a, b) {
  const cn = a.coachNumber < b.coachNumber ? -1 : a.coachNumber > b.coachNumber ? 1 : 0
  return cn !== 0 ? cn : a.berthNumber - b.berthNumber
}

// Search limit (localStorage-based, obfuscated)
const DAILY_SEARCH_LIMIT = 100
const _SALT = 'gS!k9Tz#vQ2xR7'
function _simpleHash(str) {
  let h = 0
  for (let i = 0; i < str.length; i++) h = ((h << 5) - h + str.charCodeAt(i)) | 0
  return (h >>> 0).toString(36)
}
function _getStorageKey() {
  const d = new Date()
  const dateStr = d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0')
  return '_gs_' + _simpleHash(_SALT + dateStr + '_cv')
}
function _makeSignature(count, key) { return _simpleHash(_SALT + ':' + key + ':' + count + ':gs') }
export function getSearchCount() {
  try {
    const key = _getStorageKey(), raw = localStorage.getItem(key)
    if (!raw) return 0
    const decoded = JSON.parse(atob(raw))
    if (decoded.s !== _makeSignature(decoded.c, key)) return DAILY_SEARCH_LIMIT
    return decoded.c || 0
  } catch (_) { return DAILY_SEARCH_LIMIT }
}
export function incrementSearchCount() {
  try {
    const key = _getStorageKey(); let count = 0
    const raw = localStorage.getItem(key)
    if (raw) { try { const d = JSON.parse(atob(raw)); if (d.s === _makeSignature(d.c, key)) count = d.c || 0 } catch (_) {} }
    count++
    localStorage.setItem(key, btoa(JSON.stringify({ c: count, s: _makeSignature(count, key) })))
  } catch (_) {}
}
export function isSearchLimitReached() { return getSearchCount() >= DAILY_SEARCH_LIMIT }

const RECENT_KEY = '_gs_recent_searches'
export function saveRecentSearch(trainNo, trainName, date, fromStn, toStn) {
  try {
    let recents = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]')
    recents = recents.filter(r => !(r.trainNo === trainNo && r.date === date && r.from === fromStn && r.to === toStn))
    recents.unshift({ trainNo, trainName: trainName || '', date, from: fromStn, to: toStn, ts: Date.now() })
    localStorage.setItem(RECENT_KEY, JSON.stringify(recents.slice(0, 3)))
  } catch (_) {}
}
export function getRecentSearches() {
  try { return JSON.parse(localStorage.getItem(RECENT_KEY) || '[]') } catch (_) { return [] }
}
