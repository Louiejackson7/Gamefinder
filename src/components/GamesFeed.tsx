'use client';

import { useState, useEffect, useCallback } from 'react';
import { EspnGame, LeagueKey, LEAGUE_CONFIG, gameIsLive, gameIsComplete } from '@/lib/espn';
import GameCard from './GameCard';
import AdBanner from './AdBanner';

const LEAGUES = Object.keys(LEAGUE_CONFIG) as LeagueKey[];

function DateTab({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
        active
          ? 'bg-[#111827] border border-blue-500 text-white'
          : 'border border-white/8 text-slate-400 hover:text-white hover:border-white/20'
      }`}
    >
      {label}
    </button>
  );
}

function SkeletonCard() {
  return (
    <div className="skeleton rounded-xl h-24 w-full" />
  );
}

function getDateString(offsetDays: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10).replace(/-/g, '');
}

function formatDateLabel(offsetDays: number): string {
  if (offsetDays === 0) return 'Today';
  if (offsetDays === 1) return 'Tomorrow';
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

export default function GamesFeed() {
  const [games, setGames] = useState<EspnGame[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeLeague, setActiveLeague] = useState<'all' | LeagueKey>('all');
  const [search, setSearch] = useState('');
  const [dateOffset, setDateOffset] = useState(0);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const fetchGames = useCallback(async (offset: number) => {
    setLoading(true);
    try {
      const dateStr = getDateString(offset);
      const res = await fetch(`/api/games?date=${dateStr}`);
      const data = await res.json();
      setGames(data.games ?? []);
      setLastUpdated(new Date());
    } catch {
      setGames([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial load + date change
  useEffect(() => {
    fetchGames(dateOffset);
  }, [dateOffset, fetchGames]);

  // Auto-refresh every 60 seconds when viewing today
  useEffect(() => {
    if (dateOffset !== 0) return;
    const timer = setInterval(() => fetchGames(0), 60_000);
    return () => clearInterval(timer);
  }, [dateOffset, fetchGames]);

  // Filter
  const filtered = games.filter((g) => {
    if (activeLeague !== 'all' && g.league !== activeLeague) return false;
    if (search) {
      const q = search.toLowerCase();
      const matchesTeam = g.competitors.some(
        (c) => c.displayName.toLowerCase().includes(q) || c.abbreviation.toLowerCase().includes(q)
      );
      if (!matchesTeam && !g.league.includes(q) && !LEAGUE_CONFIG[g.league].label.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  const liveGames     = filtered.filter(gameIsLive);
  const upcomingGames = filtered.filter((g) => !gameIsLive(g) && !gameIsComplete(g));
  const finalGames    = filtered.filter(gameIsComplete);

  return (
    <div>
      {/* ── Search + League filter ── */}
      <div className="bg-[#111827] border border-white/10 rounded-2xl p-5 mb-6">
        <div className="flex gap-3 mb-4 flex-wrap">
          <div className="relative flex-1 min-w-48">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
            <input
              type="text"
              placeholder="Search team or matchup…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#1a2236] border border-white/8 rounded-xl text-white placeholder-slate-500 text-sm pl-9 pr-4 py-2.5 outline-none focus:border-blue-500 transition-colors"
            />
          </div>
          {lastUpdated && (
            <div className="flex items-center gap-1.5 text-slate-500 text-xs self-center">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 live-dot" />
              Updated {lastUpdated.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
          )}
        </div>

        {/* League chips */}
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setActiveLeague('all')}
            className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all ${
              activeLeague === 'all'
                ? 'bg-blue-600/20 border-blue-500/50 text-blue-400'
                : 'border-white/8 text-slate-400 hover:text-white'
            }`}
          >
            All Sports
          </button>
          {LEAGUES.map((l) => (
            <button
              key={l}
              onClick={() => setActiveLeague(activeLeague === l ? 'all' : l)}
              className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all ${
                activeLeague === l
                  ? 'bg-blue-600/20 border-blue-500/50 text-blue-400'
                  : 'border-white/8 text-slate-400 hover:text-white'
              }`}
            >
              {LEAGUE_CONFIG[l].label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Date tabs ── */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-none">
        {[0, 1, 2, 3, 4, 5, 6].map((offset) => (
          <DateTab
            key={offset}
            label={formatDateLabel(offset)}
            active={dateOffset === offset}
            onClick={() => setDateOffset(offset)}
          />
        ))}
      </div>

      {/* ── TOP LEADERBOARD AD ── */}
      <AdBanner
        slot="1234567890"
        format="horizontal"
        fullWidth
        className="w-full h-24 mb-6"
      />

      {/* ── Loading skeletons ── */}
      {loading && (
        <div className="flex flex-col gap-3">
          {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
        </div>
      )}

      {/* ── No games ── */}
      {!loading && filtered.length === 0 && (
        <div className="text-center py-20 text-slate-500">
          <svg className="mx-auto mb-4 opacity-30" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
          <p className="text-slate-400 font-medium text-lg mb-1">No games found</p>
          <p className="text-sm">Try a different date, league, or search term.</p>
        </div>
      )}

      {/* ── Live games ── */}
      {!loading && liveGames.length > 0 && (
        <section className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 live-dot" />
              Live Now
            </h2>
            <span className="text-xs text-slate-600 bg-[#1a2236] border border-white/8 px-2 py-0.5 rounded-full">
              {liveGames.length} game{liveGames.length !== 1 ? 's' : ''}
            </span>
          </div>
          <div className="flex flex-col gap-3">
            {liveGames.map((g) => <GameCard key={g.id} game={g} />)}
          </div>
        </section>
      )}

      {/* ── Upcoming ── */}
      {!loading && upcomingGames.length > 0 && (
        <section className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <span className="w-0.5 h-4 bg-blue-500 rounded-full" />
              Coming Up
            </h2>
            <span className="text-xs text-slate-600 bg-[#1a2236] border border-white/8 px-2 py-0.5 rounded-full">
              {upcomingGames.length} game{upcomingGames.length !== 1 ? 's' : ''}
            </span>
          </div>
          <div className="flex flex-col gap-3">
            {upcomingGames.map((game, idx) => (
              <>
                <GameCard key={game.id} game={game} />
                {/* ── In-feed ad every 5 games ── */}
                {(idx + 1) % 5 === 0 && (
                  <AdBanner
                    key={`ad-${idx}`}
                    slot="0987654321"
                    format="rectangle"
                    className="w-full h-28"
                  />
                )}
              </>
            ))}
          </div>
        </section>
      )}

      {/* ── Final ── */}
      {!loading && finalGames.length > 0 && (
        <section className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <span className="w-0.5 h-4 bg-slate-600 rounded-full" />
              Final Scores
            </h2>
            <span className="text-xs text-slate-600 bg-[#1a2236] border border-white/8 px-2 py-0.5 rounded-full">
              {finalGames.length} game{finalGames.length !== 1 ? 's' : ''}
            </span>
          </div>
          <div className="flex flex-col gap-3 opacity-75">
            {finalGames.map((g) => <GameCard key={g.id} game={g} />)}
          </div>
        </section>
      )}

      {/* ── BOTTOM AD ── */}
      {!loading && filtered.length > 0 && (
        <AdBanner
          slot="1122334455"
          format="horizontal"
          fullWidth
          className="w-full h-24 mt-4"
        />
      )}
    </div>
  );
}
