import { NextResponse } from 'next/server';
import { fetchLeagueGames, LeagueKey, LEAGUE_CONFIG } from '@/lib/espn';

export const runtime = 'edge';
export const revalidate = 60; // revalidate every 60 seconds

const ALL_LEAGUES = Object.keys(LEAGUE_CONFIG) as LeagueKey[];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const date = searchParams.get('date') ?? undefined;
  const leagueParam = searchParams.get('league');

  const leagues = leagueParam
    ? ([leagueParam] as LeagueKey[]).filter((l) => ALL_LEAGUES.includes(l))
    : ALL_LEAGUES;

  const results = await Promise.allSettled(
    leagues.map((league) => fetchLeagueGames(league, date))
  );

  const games = results
    .flatMap((r) => (r.status === 'fulfilled' ? r.value : []))
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return NextResponse.json({ games, fetchedAt: new Date().toISOString() });
}
