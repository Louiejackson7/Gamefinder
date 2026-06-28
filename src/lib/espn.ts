// ─── Types ────────────────────────────────────────────────────────────────────

export interface EspnTeam {
  id: string;
  displayName: string;
  abbreviation: string;
  logo: string;
  color: string;
  alternateColor: string;
  score?: string;
}

export interface EspnGame {
  id: string;
  name: string;
  shortName: string;
  date: string;
  status: {
    type: {
      name: string;        // "STATUS_SCHEDULED" | "STATUS_IN_PROGRESS" | "STATUS_FINAL"
      shortDetail: string; // "7:30 PM EST" or "Q3 4:22" or "Final"
      completed: boolean;
    };
    period?: number;
    displayClock?: string;
  };
  competitors: EspnTeam[];
  broadcasts: string[];
  venue?: string;
  notes?: string;
  league: LeagueKey;
}

export type LeagueKey = 'nfl' | 'nba' | 'mlb' | 'nhl' | 'ncaaf' | 'ncaab' | 'mls' | 'epl';

// ─── ESPN endpoints ────────────────────────────────────────────────────────────

const ESPN_BASE = 'https://site.api.espn.com/apis/site/v2/sports';

export const LEAGUE_CONFIG: Record<LeagueKey, { sport: string; league: string; label: string; color: string }> = {
  nfl:   { sport: 'football',    league: 'nfl',                   label: 'NFL',     color: '#013369' },
  nba:   { sport: 'basketball',  league: 'nba',                   label: 'NBA',     color: '#C9082A' },
  mlb:   { sport: 'baseball',    league: 'mlb',                   label: 'MLB',     color: '#002D72' },
  nhl:   { sport: 'hockey',      league: 'nhl',                   label: 'NHL',     color: '#000000' },
  ncaaf: { sport: 'football',    league: 'college-football',      label: 'NCAAF',   color: '#8B1A1A' },
  ncaab: { sport: 'basketball',  league: 'mens-college-basketball', label: 'NCAAB', color: '#FDB927' },
  mls:   { sport: 'soccer',      league: 'usa.1',                 label: 'MLS',     color: '#005293' },
  epl:   { sport: 'soccer',      league: 'eng.1',                 label: 'EPL',     color: '#3D195B' },
};

// ─── Where-to-watch mapping ────────────────────────────────────────────────────
// Maps broadcast names → streaming service info

export interface ServiceInfo {
  name: string;
  shortName: string;
  url: string;
  free: boolean;
  price?: string;
  color: string;
}

export const BROADCAST_MAP: Record<string, ServiceInfo> = {
  'ESPN':           { name: 'ESPN',            shortName: 'ESPN',    url: 'https://espn.com',            free: false, price: 'Cable/TV',   color: '#cc0000' },
  'ESPN2':          { name: 'ESPN2',           shortName: 'ESPN2',   url: 'https://espn.com',            free: false, price: 'Cable/TV',   color: '#cc0000' },
  'ESPNU':          { name: 'ESPNU',           shortName: 'ESPNU',   url: 'https://espn.com',            free: false, price: 'Cable/TV',   color: '#cc0000' },
  'ESPN+':          { name: 'ESPN+',           shortName: 'ESPN+',   url: 'https://plus.espn.com',       free: false, price: '$10.99/mo',  color: '#cc0000' },
  'ABC':            { name: 'ABC (Free)',       shortName: 'ABC',     url: 'https://abc.com',             free: true,  price: 'Free OTA',   color: '#000d6b' },
  'CBS':            { name: 'CBS (Free)',       shortName: 'CBS',     url: 'https://cbssports.com',       free: true,  price: 'Free OTA',   color: '#0033a0' },
  'NBC':            { name: 'NBC (Free)',       shortName: 'NBC',     url: 'https://nbcsports.com',       free: true,  price: 'Free OTA',   color: '#0032a0' },
  'FOX':            { name: 'Fox Sports',       shortName: 'FOX',     url: 'https://foxsports.com',       free: true,  price: 'Free OTA',   color: '#003087' },
  'FS1':            { name: 'Fox Sports 1',     shortName: 'FS1',     url: 'https://foxsports.com',       free: false, price: 'Cable/TV',   color: '#003087' },
  'NFL Network':    { name: 'NFL Network',      shortName: 'NFLN',    url: 'https://nfl.com',             free: false, price: 'Cable/TV',   color: '#013369' },
  'NFL+':           { name: 'NFL+',             shortName: 'NFL+',    url: 'https://nfl.com/plus',        free: false, price: '$7.99/mo',   color: '#013369' },
  'Amazon Prime':   { name: 'Prime Video',      shortName: 'Prime',   url: 'https://primevideo.com',      free: false, price: '$8.99/mo',   color: '#00A8E0' },
  'Prime Video':    { name: 'Prime Video',      shortName: 'Prime',   url: 'https://primevideo.com',      free: false, price: '$8.99/mo',   color: '#00A8E0' },
  'TNT':            { name: 'TNT / Max',        shortName: 'TNT',     url: 'https://max.com',             free: false, price: 'Cable/TV',   color: '#7b1fa2' },
  'TBS':            { name: 'TBS',              shortName: 'TBS',     url: 'https://max.com',             free: false, price: 'Cable/TV',   color: '#7b1fa2' },
  'NBA TV':         { name: 'NBA TV',           shortName: 'NBATV',   url: 'https://nba.com/watch',       free: false, price: 'Cable/TV',   color: '#C9082A' },
  'League Pass':    { name: 'NBA League Pass',  shortName: 'LP',      url: 'https://nba.com/league-pass', free: false, price: '$14.99/mo',  color: '#C9082A' },
  'Peacock':        { name: 'Peacock',          shortName: 'Peacock', url: 'https://peacocktv.com',       free: false, price: '$7.99/mo',   color: '#000000' },
  'Paramount+':     { name: 'Paramount+',       shortName: 'P+',      url: 'https://paramountplus.com',   free: false, price: '$7.99/mo',   color: '#0064FF' },
  'Apple TV+':      { name: 'Apple TV+',        shortName: 'Apple',   url: 'https://tv.apple.com',        free: false, price: '$9.99/mo',   color: '#555555' },
  'MLS Season Pass':{ name: 'MLS Season Pass',  shortName: 'MLS',     url: 'https://tv.apple.com/channel/uca5b6254abb2b01f63e1c0e79', free: false, price: '$12.99/mo', color: '#005293' },
  'Universo':       { name: 'Universo',         shortName: 'UNI',     url: 'https://nbc.com/network/universo', free: false, price: 'Cable/TV', color: '#e87722' },
  'truTV':          { name: 'truTV',            shortName: 'truTV',   url: 'https://max.com',             free: false, price: 'Cable/TV',   color: '#7b1fa2' },
  'USA':            { name: 'USA Network',      shortName: 'USA',     url: 'https://usanetwork.com',      free: false, price: 'Cable/TV',   color: '#0032a0' },
  'Golf Channel':   { name: 'Golf Channel',     shortName: 'Golf',    url: 'https://golfchannel.com',     free: false, price: 'Cable/TV',   color: '#006633' },
};

// ─── Fetch scoreboard ──────────────────────────────────────────────────────────

export async function fetchLeagueGames(leagueKey: LeagueKey, dateStr?: string): Promise<EspnGame[]> {
  const cfg = LEAGUE_CONFIG[leagueKey];
  let url = `${ESPN_BASE}/${cfg.sport}/${cfg.league}/scoreboard`;
  if (dateStr) url += `?dates=${dateStr}`;

  try {
    const res = await fetch(url, {
      next: { revalidate: 60 }, // cache 60s in Next.js
      headers: { 'User-Agent': 'GameFinder/1.0' },
    });
    if (!res.ok) return [];
    const data = await res.json();

    return (data.events ?? []).map((event: any): EspnGame => {
      const comp = event.competitions?.[0] ?? {};
      const competitors: EspnTeam[] = (comp.competitors ?? []).map((c: any) => ({
        id: c.team?.id ?? '',
        displayName: c.team?.displayName ?? c.team?.name ?? 'TBD',
        abbreviation: c.team?.abbreviation ?? '',
        logo: c.team?.logo ?? '',
        color: c.team?.color ?? '333333',
        alternateColor: c.team?.alternateColor ?? 'ffffff',
        score: c.score,
      }));

      const broadcasts: string[] = [];
      (comp.broadcasts ?? []).forEach((b: any) => {
        (b.names ?? []).forEach((n: string) => {
          if (!broadcasts.includes(n)) broadcasts.push(n);
        });
      });

      return {
        id: event.id,
        name: event.name,
        shortName: event.shortName,
        date: comp.date ?? event.date,
        status: {
          type: {
            name: comp.status?.type?.name ?? 'STATUS_SCHEDULED',
            shortDetail: comp.status?.type?.shortDetail ?? '',
            completed: comp.status?.type?.completed ?? false,
          },
          period: comp.status?.period,
          displayClock: comp.status?.displayClock,
        },
        competitors,
        broadcasts,
        venue: comp.venue?.fullName,
        notes: (comp.notes ?? []).map((n: any) => n.headline).join(' · '),
        league: leagueKey,
      };
    });
  } catch {
    return [];
  }
}

export function gameIsLive(game: EspnGame): boolean {
  return game.status.type.name === 'STATUS_IN_PROGRESS';
}

export function gameIsComplete(game: EspnGame): boolean {
  return game.status.type.completed || game.status.type.name === 'STATUS_FINAL';
}

export function gameIsScheduled(game: EspnGame): boolean {
  return !gameIsLive(game) && !gameIsComplete(game);
}

export function getServices(game: EspnGame): ServiceInfo[] {
  const seen = new Set<string>();
  const services: ServiceInfo[] = [];
  for (const b of game.broadcasts) {
    const svc = BROADCAST_MAP[b];
    if (svc && !seen.has(svc.shortName)) {
      seen.add(svc.shortName);
      services.push(svc);
    }
  }
  // If nothing mapped, return a fallback
  if (services.length === 0 && game.broadcasts.length > 0) {
    services.push({
      name: game.broadcasts[0],
      shortName: game.broadcasts[0],
      url: 'https://google.com/search?q=' + encodeURIComponent('watch ' + game.broadcasts[0]),
      free: false,
      color: '#444',
    });
  }
  return services;
}

export function formatGameTime(game: EspnGame): string {
  if (gameIsLive(game)) {
    const clock = game.status.displayClock ?? '';
    const period = game.status.period;
    if (game.league === 'nfl' || game.league === 'ncaaf') return `Q${period} ${clock}`;
    if (game.league === 'nba' || game.league === 'ncaab') return `Q${period} ${clock}`;
    if (game.league === 'nhl') return `P${period} ${clock}`;
    if (game.league === 'mlb') return game.status.type.shortDetail;
    return game.status.type.shortDetail;
  }
  if (gameIsComplete(game)) return 'Final';
  return game.status.type.shortDetail; // "7:30 PM EST"
}
