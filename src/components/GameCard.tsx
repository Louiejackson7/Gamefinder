'use client';

import Image from 'next/image';
import { EspnGame, getServices, formatGameTime, gameIsLive, gameIsComplete, LEAGUE_CONFIG } from '@/lib/espn';
import { useState } from 'react';

interface GameCardProps {
  game: EspnGame;
}

export default function GameCard({ game }: GameCardProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const services = getServices(game);
  const isLive = gameIsLive(game);
  const isFinal = gameIsComplete(game);
  const timeDisplay = formatGameTime(game);
  const leagueCfg = LEAGUE_CONFIG[game.league];

  const home = game.competitors.find((c) => c.id) ?? game.competitors[0];
  const away = game.competitors[1] ?? game.competitors[0];

  return (
    <>
      {/* ── Card ── */}
      <div
        onClick={() => setModalOpen(true)}
        className={`
          group relative flex items-center justify-between gap-4 p-4 rounded-xl border cursor-pointer
          transition-all duration-150
          ${isLive
            ? 'bg-emerald-950/30 border-emerald-600/30 hover:border-emerald-500/50'
            : 'bg-[#111827] border-white/8 hover:border-white/20 hover:bg-[#1a2236]'}
        `}
      >
        {/* League + time */}
        <div className="flex flex-col gap-2 min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className="text-[10px] font-bold tracking-widest px-2 py-0.5 rounded"
              style={{ background: leagueCfg.color + '33', color: leagueCfg.color === '#000000' ? '#94a3b8' : leagueCfg.color }}
            >
              {leagueCfg.label}
            </span>

            {isLive ? (
              <span className="flex items-center gap-1.5 text-emerald-400 text-[11px] font-bold uppercase tracking-wide">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 live-dot" />
                LIVE · {timeDisplay}
              </span>
            ) : isFinal ? (
              <span className="text-slate-500 text-xs font-medium">Final</span>
            ) : (
              <span className="text-slate-400 text-xs">{timeDisplay}</span>
            )}

            {game.notes && (
              <span className="text-slate-500 text-[11px] truncate">{game.notes}</span>
            )}
          </div>

          {/* Matchup */}
          <div className="flex items-center gap-3">
            {/* Away */}
            <div className="flex items-center gap-2 min-w-0">
              {away.logo && (
                <Image src={away.logo} alt={away.abbreviation} width={28} height={28} className="object-contain" unoptimized />
              )}
              <span className="font-semibold text-sm text-slate-200 truncate">{away.abbreviation || away.displayName}</span>
              {(isLive || isFinal) && away.score !== undefined && (
                <span className="text-lg font-bold font-display text-white">{away.score}</span>
              )}
            </div>

            <span className="text-slate-600 text-xs font-medium shrink-0">vs</span>

            {/* Home */}
            <div className="flex items-center gap-2 min-w-0">
              {home.logo && (
                <Image src={home.logo} alt={home.abbreviation} width={28} height={28} className="object-contain" unoptimized />
              )}
              <span className="font-semibold text-sm text-slate-200 truncate">{home.abbreviation || home.displayName}</span>
              {(isLive || isFinal) && home.score !== undefined && (
                <span className="text-lg font-bold font-display text-white">{home.score}</span>
              )}
            </div>
          </div>

          {game.venue && (
            <p className="text-slate-600 text-[11px]">{game.venue}</p>
          )}
        </div>

        {/* Right side — services + CTA */}
        <div className="flex flex-col items-end gap-2 shrink-0">
          {services.length > 0 && (
            <div className="flex gap-1 flex-wrap justify-end">
              {services.slice(0, 3).map((s) => (
                <span
                  key={s.shortName}
                  className="text-[10px] font-bold px-1.5 py-0.5 rounded"
                  style={{ background: s.free ? '#052e16' : '#1e293b', color: s.free ? '#4ade80' : '#94a3b8', border: `1px solid ${s.free ? '#166534' : '#334155'}` }}
                >
                  {s.shortName}
                </span>
              ))}
            </div>
          )}
          <button className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition-colors">
            Where to Watch →
          </button>
        </div>
      </div>

      {/* ── Modal ── */}
      {modalOpen && (
        <div
          className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="bg-[#111827] border border-white/15 rounded-2xl w-full max-w-md shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header */}
            <div className="flex items-start justify-between p-6 pb-4">
              <div>
                <span
                  className="text-[10px] font-bold tracking-widest block mb-1"
                  style={{ color: leagueCfg.color === '#000000' ? '#94a3b8' : leagueCfg.color }}
                >
                  {leagueCfg.label}
                </span>
                <h2 className="text-xl font-bold font-display text-white">{game.shortName}</h2>
                <p className="text-slate-400 text-sm mt-1">
                  {isLive ? `🔴 Live · ${timeDisplay}` : isFinal ? 'Final' : timeDisplay}
                  {game.venue ? ` · ${game.venue}` : ''}
                </p>
              </div>
              <button
                onClick={() => setModalOpen(false)}
                className="text-slate-500 hover:text-slate-300 transition-colors p-1"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
              </button>
            </div>

            {/* Score (if live or final) */}
            {(isLive || isFinal) && (
              <div className="mx-6 mb-4 bg-[#1a2236] rounded-xl p-4 flex items-center justify-around">
                <div className="text-center">
                  {away.logo && <Image src={away.logo} alt={away.abbreviation} width={36} height={36} className="mx-auto mb-1 object-contain" unoptimized />}
                  <div className="text-white font-semibold text-sm">{away.abbreviation}</div>
                  <div className="text-3xl font-bold font-display text-white mt-1">{away.score ?? '–'}</div>
                </div>
                <div className="text-slate-500 text-sm font-medium">vs</div>
                <div className="text-center">
                  {home.logo && <Image src={home.logo} alt={home.abbreviation} width={36} height={36} className="mx-auto mb-1 object-contain" unoptimized />}
                  <div className="text-white font-semibold text-sm">{home.abbreviation}</div>
                  <div className="text-3xl font-bold font-display text-white mt-1">{home.score ?? '–'}</div>
                </div>
              </div>
            )}

            {/* Services */}
            <div className="px-6 pb-2">
              <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-widest mb-3">Where to Watch</p>
              {services.length === 0 ? (
                <p className="text-slate-500 text-sm">Broadcast info not yet available. Check back closer to game time.</p>
              ) : (
                <div className="flex flex-col gap-2">
                  {services.map((s) => (
                    <a
                      key={s.shortName}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between bg-[#1a2236] hover:bg-[#243050] border border-white/8 hover:border-white/20 rounded-xl px-4 py-3 transition-all group"
                    >
                      <div>
                        <div className="font-semibold text-white text-sm">{s.name}</div>
                        <div className="text-slate-400 text-xs mt-0.5">
                          {s.free
                            ? '✅ Free — over the air or with cable'
                            : `💳 ${s.price}`}
                        </div>
                      </div>
                      <span className="text-slate-400 group-hover:text-blue-400 text-sm font-semibold transition-colors">
                        {s.free ? 'Tune in →' : 'Subscribe →'}
                      </span>
                    </a>
                  ))}
                </div>
              )}
            </div>

            <p className="text-center text-slate-600 text-[11px] py-4">
              Powered by GameFinder · Data via ESPN
            </p>
          </div>
        </div>
      )}
    </>
  );
}
