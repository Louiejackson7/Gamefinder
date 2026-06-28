import GamesFeed from '@/components/GamesFeed';
import AdBanner from '@/components/AdBanner';

export const dynamic = 'force-dynamic';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg)' }}>
      {/* ── Nav ── */}
      <nav className="sticky top-0 z-40 bg-[#0a0e1a]/90 backdrop-blur-md border-b border-white/8">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2.5">
            <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-white text-sm font-display">G</div>
            <span className="font-bold text-white font-display text-lg">
              Game<span className="text-blue-400">Finder</span>
            </span>
          </a>
          <div className="flex items-center gap-1">
            <a href="#" className="text-slate-400 hover:text-white text-sm px-3 py-1.5 rounded-lg hover:bg-white/5 transition-all">Leagues</a>
            <a href="#" className="text-slate-400 hover:text-white text-sm px-3 py-1.5 rounded-lg hover:bg-white/5 transition-all">About</a>
            <a
              href="#alerts"
              className="text-sm font-semibold px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition-colors ml-1"
            >
              Get Alerts
            </a>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <div className="max-w-6xl mx-auto w-full px-4 pt-12 pb-8 text-center">
        <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold tracking-wider uppercase px-3 py-1.5 rounded-full mb-5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 live-dot" />
          Live game data · Updates every 60 seconds
        </div>
        <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl text-white mb-4 leading-tight tracking-tight">
          Stop guessing.<br />
          <span className="text-blue-400">Find your game</span> in seconds.
        </h1>
        <p className="text-slate-400 text-lg max-w-xl mx-auto">
          Search any team and instantly see which app or channel is airing the game — NFL, NBA, MLB, NHL, College, MLS, and EPL.
        </p>
      </div>

      {/* ── Main layout: feed + sidebar ── */}
      <main className="max-w-6xl mx-auto w-full px-4 pb-16 flex gap-6 items-start">
        {/* Games feed */}
        <div className="flex-1 min-w-0">
          <GamesFeed />
        </div>

        {/* Sidebar — desktop only */}
        <aside className="hidden lg:flex flex-col gap-4 w-72 shrink-0 sticky top-20">
          {/* Sidebar ad */}
          <AdBanner
            slot="5566778899"
            format="vertical"
            className="w-full h-[600px]"
          />

          {/* Streaming services legend */}
          <div className="bg-[#111827] border border-white/8 rounded-2xl p-5">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Streaming guide</p>
            {[
              { name: 'ESPN / ABC / NBC / CBS / FOX', note: 'Free with cable or OTA antenna', free: true },
              { name: 'ESPN+', note: '$10.99/mo', free: false },
              { name: 'Prime Video', note: '$8.99/mo or Prime', free: false },
              { name: 'Peacock', note: '$7.99/mo', free: false },
              { name: 'Paramount+', note: '$7.99/mo', free: false },
              { name: 'Apple TV+', note: '$9.99/mo', free: false },
              { name: 'NBA League Pass', note: '$14.99/mo', free: false },
              { name: 'NFL+', note: '$7.99/mo', free: false },
              { name: 'MLS Season Pass', note: '$12.99/mo via Apple', free: false },
            ].map((s) => (
              <div key={s.name} className="flex items-start gap-2 py-1.5 border-b border-white/5 last:border-0">
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0 mt-0.5 ${s.free ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-[#1a2236] text-slate-400 border border-white/8'}`}>
                  {s.free ? 'FREE' : '$'}
                </span>
                <div>
                  <div className="text-slate-300 text-xs font-medium">{s.name}</div>
                  <div className="text-slate-600 text-[10px]">{s.note}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Email alerts */}
          <div id="alerts" className="bg-[#111827] border border-white/8 rounded-2xl p-5">
            <p className="font-display font-bold text-white text-sm mb-1">🔔 Game Alerts</p>
            <p className="text-slate-400 text-xs mb-3">Get notified 30 min before your team's game — with the channel.</p>
            <input
              type="email"
              placeholder="your@email.com"
              className="w-full bg-[#1a2236] border border-white/10 rounded-lg text-white placeholder-slate-600 text-xs px-3 py-2 outline-none focus:border-blue-500 mb-2 transition-colors"
            />
            <button className="w-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold py-2 rounded-lg transition-colors">
              Get Alerts — Free
            </button>
          </div>
        </aside>
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-white/8 mt-auto">
        <div className="max-w-6xl mx-auto px-4 py-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="font-display font-bold text-white">GameFinder</span>
            <p className="text-slate-500 text-xs mt-1">Find where to watch any game, instantly. Free forever.</p>
          </div>
          <div className="flex gap-4">
            {['About', 'Privacy', 'Contact', 'Advertise'].map((l) => (
              <a key={l} href="#" className="text-slate-500 hover:text-slate-300 text-xs transition-colors">{l}</a>
            ))}
          </div>
          <p className="text-slate-700 text-[10px] w-full">
            Game data sourced from ESPN's public API. GameFinder is not affiliated with ESPN, NFL, NBA, MLB, NHL, MLS, or any sports league.
            Ad revenue keeps this site free for everyone.
          </p>
        </div>
      </footer>
    </div>
  );
}
