// import Link from 'next/link'
// import { Train, Zap, Route, Search, CheckCircle, ArrowRight, Star, Users, Clock, Shield } from 'lucide-react'
// import Navbar from '@/components/Navbar'

// export default function LandingPage() {
//   return (
//     <div className="min-h-screen bg-cream overflow-x-hidden">
//       <Navbar />

//       {/* Hero */}
//       <section className="relative pt-28 pb-20 px-4">
//         {/* Background decoration */}
//         <div className="absolute inset-0 overflow-hidden pointer-events-none">
//           <div className="absolute top-24 right-[-10%] w-96 h-96 rounded-full bg-rail/5 blur-3xl" />
//           <div className="absolute bottom-0 left-[-5%] w-72 h-72 rounded-full bg-saffron/10 blur-3xl" />
//           {/* Track pattern */}
//           <div className="absolute bottom-12 left-0 right-0 h-px opacity-10"
//             style={{ background: 'repeating-linear-gradient(90deg, #E8420A 0px, #E8420A 12px, transparent 12px, transparent 20px)' }} />
//         </div>

//         <div className="max-w-4xl mx-auto text-center relative">
//           {/* Badge */}
//           <div className="inline-flex items-center gap-2 bg-rail/10 text-rail-600 text-xs font-600 uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
//             <span className="w-1.5 h-1.5 rounded-full bg-rail animate-pulse-slow" />
//             Free · No login required
//           </div>

//           <h1 className="font-display font-800 text-4xl sm:text-5xl md:text-6xl text-ink-900 leading-[1.05] tracking-tight mb-5">
//             Find Vacant Berths<br />
//             <span className="text-rail">Instantly.</span>
//           </h1>

//           <p className="text-base sm:text-lg text-ink-400 max-w-xl mx-auto mb-8 leading-relaxed">
//             Check real-time seat availability on any Indian Railways train.
//             Smart multi-hop journey planning when no single seat covers your route.
//           </p>

//           <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
//             <Link href="/check"
//               className="bg-rail text-white font-display font-600 text-base px-8 py-3.5 rounded-2xl hover:bg-rail-600 transition-all flex items-center gap-2 group active:scale-[0.98]">
//               Check Vacancy Now
//               <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
//             </Link>
//             <a href="#how-it-works"
//               className="text-ink-500 hover:text-ink-800 text-sm font-500 flex items-center gap-1.5 transition-colors">
//               How does it work?
//             </a>
//           </div>

//           {/* Trust signals */}
//           <div className="flex items-center justify-center gap-5 mt-8 text-xs text-ink-400">
//             <div className="flex items-center gap-1.5">
//               <Shield className="w-3.5 h-3.5 text-green-500" />
//               Direct IRCTC data
//             </div>
//             <div className="w-px h-3 bg-ink-200" />
//             <div className="flex items-center gap-1.5">
//               <Zap className="w-3.5 h-3.5 text-saffron-500" />
//               Real-time results
//             </div>
//             <div className="w-px h-3 bg-ink-200" />
//             <div className="flex items-center gap-1.5">
//               <Star className="w-3.5 h-3.5 text-rail" />
//               100% free
//             </div>
//           </div>
//         </div>

//         {/* Hero mock card */}
//         <div className="max-w-md mx-auto mt-14 relative">
//           <div className="bg-ink-800 rounded-3xl p-5 shadow-2xl text-white">
//             <div className="flex items-center gap-2 mb-3">
//               <div className="w-6 h-6 bg-rail rounded-md flex items-center justify-center">
//                 <Train className="w-3.5 h-3.5 text-white" />
//               </div>
//               <span className="font-mono text-xs text-ink-300">12952 — MUMBAI RAJDHANI</span>
//             </div>
//             <div className="flex items-center justify-between mb-4">
//               <div>
//                 <div className="text-xs text-ink-400 mb-0.5">From</div>
//                 <div className="text-sm font-600">New Delhi</div>
//               </div>
//               <div className="flex-1 flex items-center justify-center">
//                 <div className="h-px flex-1 bg-ink-600" />
//                 <div className="w-2 h-2 border-2 border-rail rounded-full mx-2" />
//                 <div className="h-px flex-1 bg-ink-600" />
//               </div>
//               <div className="text-right">
//                 <div className="text-xs text-ink-400 mb-0.5">To</div>
//                 <div className="text-sm font-600">Mumbai Central</div>
//               </div>
//             </div>
//             {/* Coach strips */}
//             <div className="grid grid-cols-6 gap-1.5">
//               {[
//                 {n:'H1',v:3,cls:'1A'},{n:'A1',v:0,cls:'2A'},{n:'A2',v:5,cls:'2A'},
//                 {n:'B1',v:2,cls:'3A'},{n:'B2',v:8,cls:'3A'},{n:'S1',v:12,cls:'SL'},
//               ].map(c => (
//                 <div key={c.n} className={`rounded-lg p-1.5 text-center ${c.v > 0 ? 'bg-green-500/20' : 'bg-ink-700'}`}>
//                   <div className={`text-[10px] font-700 ${c.v > 0 ? 'text-green-400' : 'text-ink-500'}`}>{c.n}</div>
//                   <div className={`text-base font-display font-800 ${c.v > 0 ? 'text-green-300' : 'text-ink-600'}`}>{c.v}</div>
//                 </div>
//               ))}
//             </div>
//             <div className="mt-3 pt-3 border-t border-ink-700 flex items-center justify-between">
//               <div className="flex items-center gap-1.5 text-xs text-green-400">
//                 <CheckCircle className="w-3.5 h-3.5" />
//                 Chart prepared
//               </div>
//               <div className="text-xs text-ink-400">30 total vacant</div>
//             </div>
//           </div>
//           {/* Floating path card */}
//           <div className="absolute -bottom-6 -right-4 sm:-right-8 bg-white border border-ink-100 rounded-2xl p-3 shadow-lg w-40">
//             <div className="text-[10px] text-ink-300 font-500 uppercase tracking-wider mb-1.5">Journey Path</div>
//             <div className="flex items-center gap-1 text-xs text-ink-600 mb-1">
//               <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
//               <span className="font-600">Berth 32</span>
//               <span className="text-ink-300">· B1</span>
//             </div>
//             <div className="flex items-center gap-1 text-xs text-ink-400">
//               <div className="w-1.5 h-1.5 rounded-full bg-rail" />
//               Switch at AGC
//             </div>
//             <div className="flex items-center gap-1 text-xs text-ink-600 mt-1">
//               <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
//               <span className="font-600">Berth 7</span>
//               <span className="text-ink-300">· S1</span>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Stats strip */}
//       <section className="bg-ink-800 py-10 px-4">
//         <div className="max-w-3xl mx-auto grid grid-cols-3 gap-8 text-center">
//           {[
//             { n: '1000+', l: 'Trains supported' },
//             { n: '3 sec', l: 'Average search time' },
//             { n: '100%', l: 'Free, always' },
//           ].map(s => (
//             <div key={s.n}>
//               <div className="font-display font-800 text-3xl text-white">{s.n}</div>
//               <div className="text-xs text-ink-400 mt-1 font-500">{s.l}</div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Features */}
//       <section className="py-20 px-4" id="how-it-works">
//         <div className="max-w-4xl mx-auto">
//           <div className="text-center mb-12">
//             <div className="inline-flex items-center gap-2 bg-ink-50 text-ink-400 text-xs font-600 uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
//               How it works
//             </div>
//             <h2 className="font-display font-800 text-3xl sm:text-4xl text-ink-800 tracking-tight">
//               Smart vacancy checking,<br />
//               <span className="text-rail">powered by IRCTC data</span>
//             </h2>
//           </div>

//           <div className="grid sm:grid-cols-3 gap-4">
//             {[
//               {
//                 icon: Search, n: '01',
//                 title: 'Enter Train Details',
//                 desc: 'Type your 5-digit train number and stations are auto-loaded. Pick your boarding and destination stops.',
//                 color: 'bg-blue-50 text-blue-600',
//               },
//               {
//                 icon: Zap, n: '02',
//                 title: 'Instant Scan',
//                 desc: 'We scan every coach in parallel — pulling real-time berth data directly from IRCTC servers.',
//                 color: 'bg-rail/10 text-rail-600',
//               },
//               {
//                 icon: Route, n: '03',
//                 title: 'Seat Hop Paths',
//                 desc: 'No single vacant berth? Our DFS algorithm finds multi-hop paths so you can still travel comfortably.',
//                 color: 'bg-green-50 text-green-600',
//               },
//             ].map((f, i) => {
//               const Icon = f.icon
//               return (
//                 <div key={i} className="bg-white border border-ink-100 rounded-3xl p-6 relative overflow-hidden group hover:border-ink-200 transition-colors">
//                   <div className="absolute top-4 right-4 font-display font-800 text-4xl text-ink-50 group-hover:text-ink-100 transition-colors">
//                     {f.n}
//                   </div>
//                   <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${f.color}`}>
//                     <Icon className="w-5 h-5" />
//                   </div>
//                   <h3 className="font-display font-700 text-base text-ink-800 mb-2">{f.title}</h3>
//                   <p className="text-sm text-ink-400 leading-relaxed">{f.desc}</p>
//                 </div>
//               )
//             })}
//           </div>
//         </div>
//       </section>

//       {/* Use case section */}
//       <section className="py-16 px-4 bg-paper">
//         <div className="max-w-3xl mx-auto">
//           <div className="text-center mb-10">
//             <h2 className="font-display font-800 text-2xl sm:text-3xl text-ink-800">
//               Who is this for?
//             </h2>
//           </div>
//           <div className="grid sm:grid-cols-2 gap-4">
//             {[
//               {
//                 emoji: '🎫',
//                 title: 'Waitlisted passengers',
//                 desc: "Your ticket is WL but you suspect there are vacant berths on board. Verify before boarding.",
//               },
//               {
//                 emoji: '🛏️',
//                 title: 'Upgrading your journey',
//                 desc: 'Find empty berths in higher classes that you can request the TTE to allocate.',
//               },
//               {
//                 emoji: '🔄',
//                 title: 'Last-minute travelers',
//                 desc: 'No confirmed ticket? Find trains with multiple vacant seats and hop on today.',
//               },
//               {
//                 emoji: '📍',
//                 title: 'Partial route travelers',
//                 desc: 'Joining mid-route? Check which berths are free from your boarding station.',
//               },
//             ].map((u, i) => (
//               <div key={i} className="flex gap-4 bg-white border border-ink-100 rounded-2xl p-5">
//                 <div className="text-2xl shrink-0">{u.emoji}</div>
//                 <div>
//                   <div className="font-display font-700 text-sm text-ink-800 mb-1">{u.title}</div>
//                   <div className="text-sm text-ink-400 leading-relaxed">{u.desc}</div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CTA */}
//       <section className="py-20 px-4">
//         <div className="max-w-lg mx-auto">
//           <div className="bg-ink-800 rounded-3xl p-8 sm:p-10 text-center relative overflow-hidden">
//             <div className="absolute top-0 right-0 w-48 h-48 bg-rail/10 rounded-full blur-2xl pointer-events-none" />
//             <div className="relative">
//               <div className="w-14 h-14 bg-rail/20 rounded-2xl flex items-center justify-center mx-auto mb-5">
//                 <Train className="w-7 h-7 text-rail-300" />
//               </div>
//               <h2 className="font-display font-800 text-2xl sm:text-3xl text-white mb-3 tracking-tight">
//                 Ready to find your seat?
//               </h2>
//               <p className="text-sm text-ink-300 mb-6 leading-relaxed">
//                 Free, no login, no ads. Just enter your train number and go.
//               </p>
//               <Link href="/check"
//                 className="inline-flex items-center gap-2 bg-rail text-white font-display font-600 text-base px-8 py-3.5 rounded-2xl hover:bg-rail-600 transition-all group">
//                 Check Vacancy Now
//                 <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
//               </Link>
//               <p className="text-xs text-ink-500 mt-4">3 free searches per day · No signup needed</p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="border-t border-ink-100 py-8 px-4">
//         <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
//           <div className="flex items-center gap-2">
//             <div className="w-6 h-6 bg-rail rounded-md flex items-center justify-center">
//               <Train className="w-3.5 h-3.5 text-white" />
//             </div>
//             <span className="font-display font-700 text-ink-700">Rail<span className="text-rail">Seat</span></span>
//           </div>
//           <p className="text-xs text-ink-300 text-center">
//             Not affiliated with IRCTC or Indian Railways. Data sourced directly from IRCTC APIs.
//           </p>
//           <p className="text-xs text-ink-300">© 2025 RailSeat</p>
//         </div>
//       </footer>
//     </div>
//   )
// }


import Link from 'next/link'
import { Train, Zap, Route, Search, CheckCircle, ArrowRight, Star, Shield } from 'lucide-react'
import Navbar from '@/components/Navbar'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-cream overflow-x-hidden">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-28 pb-20 px-4">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-24 right-[-10%] w-96 h-96 rounded-full bg-rail/5 blur-3xl" />
          <div className="absolute bottom-0 left-[-5%] w-72 h-72 rounded-full bg-saffron/10 blur-3xl" />
          {/* Track pattern */}
          <div className="absolute bottom-12 left-0 right-0 h-px opacity-10"
            style={{ background: 'repeating-linear-gradient(90deg, #E8420A 0px, #E8420A 12px, transparent 12px, transparent 20px)' }} />
        </div>

        <div className="max-w-4xl mx-auto text-center relative">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-rail/10 text-rail-600 text-xs font-600 uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-rail animate-pulse-slow" />
            Free · No login required
          </div>

          <h1 className="font-display font-800 text-4xl sm:text-5xl md:text-6xl text-ink-900 leading-[1.05] tracking-tight mb-5">
            Find Vacant Berths<br />
            <span className="text-rail">Instantly.</span>
          </h1>

          <p className="text-base sm:text-lg text-ink-400 max-w-xl mx-auto mb-8 leading-relaxed">
            Check real-time seat availability on any Indian Railways train.
            Smart multi-hop journey planning when no single seat covers your route.
          </p>

          {/* UPDATED: Native HTML Form for Quick Search */}
          <form action="/check" method="GET" className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <div className="relative w-full sm:w-auto">
              <Train className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-ink-300" />
              <input
                type="text"
                name="train"
                inputMode="numeric"
                maxLength={5}
                placeholder="Train No."
                required
                className="bg-white border border-ink-100 rounded-2xl pl-11 pr-4 py-3.5 font-display font-600 text-ink-800 placeholder:text-ink-300 focus:border-rail focus:ring-1 focus:ring-rail outline-none w-full sm:w-44 shadow-sm"
              />
            </div>
            
            <button type="submit"
              className="w-full sm:w-auto bg-rail text-white font-display font-600 text-base px-8 py-3.5 rounded-2xl hover:bg-rail-600 transition-all flex items-center justify-center gap-2 group active:scale-[0.98]">
              Check Vacancy Now
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
            
            <a href="#how-it-works"
              className="text-ink-500 hover:text-ink-800 text-sm font-500 flex items-center justify-center gap-1.5 transition-colors sm:ml-2 mt-2 sm:mt-0">
              How does it work?
            </a>
          </form>

          {/* Trust signals */}
          <div className="flex items-center justify-center gap-5 mt-8 text-xs text-ink-400">
            <div className="flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-green-500" />
              Direct IRCTC data
            </div>
            <div className="w-px h-3 bg-ink-200" />
            <div className="flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-saffron-500" />
              Real-time results
            </div>
            <div className="w-px h-3 bg-ink-200" />
            <div className="flex items-center gap-1.5">
              <Star className="w-3.5 h-3.5 text-rail" />
              100% free
            </div>
          </div>
        </div>

        {/* Hero mock card */}
        <div className="max-w-md mx-auto mt-14 relative">
          <div className="bg-ink-800 rounded-3xl p-5 shadow-2xl text-white">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 bg-rail rounded-md flex items-center justify-center">
                <Train className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="font-mono text-xs text-ink-300">12952 — MUMBAI RAJDHANI</span>
            </div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-xs text-ink-400 mb-0.5">From</div>
                <div className="text-sm font-600">New Delhi</div>
              </div>
              <div className="flex-1 flex items-center justify-center">
                <div className="h-px flex-1 bg-ink-600" />
                <div className="w-2 h-2 border-2 border-rail rounded-full mx-2" />
                <div className="h-px flex-1 bg-ink-600" />
              </div>
              <div className="text-right">
                <div className="text-xs text-ink-400 mb-0.5">To</div>
                <div className="text-sm font-600">Mumbai Central</div>
              </div>
            </div>
            {/* Coach strips */}
            <div className="grid grid-cols-6 gap-1.5">
              {[
                {n:'H1',v:3,cls:'1A'},{n:'A1',v:0,cls:'2A'},{n:'A2',v:5,cls:'2A'},
                {n:'B1',v:2,cls:'3A'},{n:'B2',v:8,cls:'3A'},{n:'S1',v:12,cls:'SL'},
              ].map(c => (
                <div key={c.n} className={`rounded-lg p-1.5 text-center ${c.v > 0 ? 'bg-green-500/20' : 'bg-ink-700'}`}>
                  <div className={`text-[10px] font-700 ${c.v > 0 ? 'text-green-400' : 'text-ink-500'}`}>{c.n}</div>
                  <div className={`text-base font-display font-800 ${c.v > 0 ? 'text-green-300' : 'text-ink-600'}`}>{c.v}</div>
                </div>
              ))}
            </div>
            <div className="mt-3 pt-3 border-t border-ink-700 flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs text-green-400">
                <CheckCircle className="w-3.5 h-3.5" />
                Chart prepared
              </div>
              <div className="text-xs text-ink-400">30 total vacant</div>
            </div>
          </div>
          {/* Floating path card */}
          <div className="absolute -bottom-6 -right-4 sm:-right-8 bg-white border border-ink-100 rounded-2xl p-3 shadow-lg w-40">
            <div className="text-[10px] text-ink-300 font-500 uppercase tracking-wider mb-1.5">Journey Path</div>
            <div className="flex items-center gap-1 text-xs text-ink-600 mb-1">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
              <span className="font-600">Berth 32</span>
              <span className="text-ink-300">· B1</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-ink-400">
              <div className="w-1.5 h-1.5 rounded-full bg-rail" />
              Switch at AGC
            </div>
            <div className="flex items-center gap-1 text-xs text-ink-600 mt-1">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
              <span className="font-600">Berth 7</span>
              <span className="text-ink-300">· S1</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="bg-ink-800 py-10 px-4">
        <div className="max-w-3xl mx-auto grid grid-cols-3 gap-8 text-center">
          {[
            { n: '1000+', l: 'Trains supported' },
            { n: '3 sec', l: 'Average search time' },
            { n: '100%', l: 'Free, always' },
          ].map(s => (
            <div key={s.n}>
              <div className="font-display font-800 text-3xl text-white">{s.n}</div>
              <div className="text-xs text-ink-400 mt-1 font-500">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4" id="how-it-works">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-ink-50 text-ink-400 text-xs font-600 uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
              How it works
            </div>
            <h2 className="font-display font-800 text-3xl sm:text-4xl text-ink-800 tracking-tight">
              Smart vacancy checking,<br />
              <span className="text-rail">powered by IRCTC data</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            {[
              {
                icon: Search, n: '01',
                title: 'Enter Train Details',
                desc: 'Type your 5-digit train number and stations are auto-loaded. Pick your boarding and destination stops.',
                color: 'bg-blue-50 text-blue-600',
              },
              {
                icon: Zap, n: '02',
                title: 'Instant Scan',
                desc: 'We scan every coach in parallel — pulling real-time berth data directly from IRCTC servers.',
                color: 'bg-rail/10 text-rail-600',
              },
              {
                icon: Route, n: '03',
                title: 'Seat Hop Paths',
                desc: 'No single vacant berth? Our DFS algorithm finds multi-hop paths so you can still travel comfortably.',
                color: 'bg-green-50 text-green-600',
              },
            ].map((f, i) => {
              const Icon = f.icon
              return (
                <div key={i} className="bg-white border border-ink-100 rounded-3xl p-6 relative overflow-hidden group hover:border-ink-200 transition-colors">
                  <div className="absolute top-4 right-4 font-display font-800 text-4xl text-ink-50 group-hover:text-ink-100 transition-colors">
                    {f.n}
                  </div>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${f.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-700 text-base text-ink-800 mb-2">{f.title}</h3>
                  <p className="text-sm text-ink-400 leading-relaxed">{f.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Use case section */}
      <section className="py-16 px-4 bg-paper">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-display font-800 text-2xl sm:text-3xl text-ink-800">
              Who is this for?
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              {
                emoji: '🎫',
                title: 'Waitlisted passengers',
                desc: "Your ticket is WL but you suspect there are vacant berths on board. Verify before boarding.",
              },
              {
                emoji: '🛏️',
                title: 'Upgrading your journey',
                desc: 'Find empty berths in higher classes that you can request the TTE to allocate.',
              },
              {
                emoji: '🔄',
                title: 'Last-minute travelers',
                desc: 'No confirmed ticket? Find trains with multiple vacant seats and hop on today.',
              },
              {
                emoji: '📍',
                title: 'Partial route travelers',
                desc: 'Joining mid-route? Check which berths are free from your boarding station.',
              },
            ].map((u, i) => (
              <div key={i} className="flex gap-4 bg-white border border-ink-100 rounded-2xl p-5">
                <div className="text-2xl shrink-0">{u.emoji}</div>
                <div>
                  <div className="font-display font-700 text-sm text-ink-800 mb-1">{u.title}</div>
                  <div className="text-sm text-ink-400 leading-relaxed">{u.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-lg mx-auto">
          <div className="bg-ink-800 rounded-3xl p-8 sm:p-10 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-rail/10 rounded-full blur-2xl pointer-events-none" />
            <div className="relative">
              <div className="w-14 h-14 bg-rail/20 rounded-2xl flex items-center justify-center mx-auto mb-5">
                <Train className="w-7 h-7 text-rail-300" />
              </div>
              <h2 className="font-display font-800 text-2xl sm:text-3xl text-white mb-3 tracking-tight">
                Ready to find your seat?
              </h2>
              <p className="text-sm text-ink-300 mb-6 leading-relaxed">
                Free, no login, no ads. Just enter your train number and go.
              </p>
              
              {/* UPDATED: Native HTML Form for Bottom CTA */}
              <form action="/check" method="GET" className="flex flex-col sm:flex-row items-center justify-center gap-2">
                <input
                  type="text"
                  name="train"
                  inputMode="numeric"
                  maxLength={5}
                  placeholder="Train No."
                  required
                  className="bg-ink-900 border border-ink-700 rounded-2xl px-6 py-3.5 font-display font-600 text-white placeholder:text-ink-500 focus:border-rail focus:ring-1 focus:ring-rail outline-none w-full sm:w-36 text-center"
                />
                <button type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-rail text-white font-display font-600 text-base px-8 py-3.5 rounded-2xl hover:bg-rail-600 transition-all group">
                  Check Vacancy
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </form>
              
              <p className="text-xs text-ink-500 mt-4">3 free searches per day · No signup needed</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-ink-100 py-8 px-4">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-rail rounded-md flex items-center justify-center">
              <Train className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-display font-700 text-ink-700">Rail<span className="text-rail">Seat</span></span>
          </div>
          <p className="text-xs text-ink-300 text-center">
            Not affiliated with IRCTC or Indian Railways. Data sourced directly from IRCTC APIs.
          </p>
          <p className="text-xs text-ink-300">© 2025 RailSeat</p>
        </div>
      </footer>
    </div>
  )
}