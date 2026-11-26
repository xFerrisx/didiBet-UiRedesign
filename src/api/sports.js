import { useEffect, useState } from "react";
import { localeOf } from "../i18n";

/**
 * Real fixtures + 1X2 market prices from ESPN's public scoreboard API.
 * No key, sends `Access-Control-Allow-Origin: *`, so it works from a static page.
 */
const BASE = "https://site.api.espn.com/apis/site/v2/sports/soccer";

export const FEED_LEAGUES = [
  {
    slug: "uefa.europa",
    name: { es: "UEFA Europa League", en: "UEFA Europa League", pt: "UEFA Europa League" },
    c1: "#FF6A00",
    c2: "#8C2A00",
  },
  {
    slug: "uefa.champions",
    name: { es: "UEFA Champions League", en: "UEFA Champions League", pt: "UEFA Champions League" },
    c1: "#5B8CFF",
    c2: "#1E2C8C",
  },
  {
    slug: "eng.1",
    name: { es: "Premier League", en: "Premier League", pt: "Premier League" },
    c1: "#8F6BFF",
    c2: "#4A2BA8",
  },
  {
    slug: "esp.1",
    name: { es: "LaLiga", en: "LaLiga", pt: "LaLiga" },
    c1: "#FFB020",
    c2: "#FF6A00",
  },
  {
    slug: "ita.1",
    name: { es: "Serie A", en: "Serie A", pt: "Serie A" },
    c1: "#4C9FDD",
    c2: "#14507F",
  },
  {
    slug: "ger.1",
    name: { es: "Bundesliga", en: "Bundesliga", pt: "Bundesliga" },
    c1: "#FF5A6A",
    c2: "#8C1220",
  },
  {
    slug: "fra.1",
    name: { es: "Ligue 1", en: "Ligue 1", pt: "Ligue 1" },
    c1: "#22E06B",
    c2: "#0B6B34",
  },
  {
    slug: "bra.1",
    name: { es: "Brasileirão", en: "Brasileirão", pt: "Brasileirão" },
    c1: "#FFD24A",
    c2: "#A66A00",
  },
  {
    slug: "usa.1",
    name: { es: "MLS", en: "MLS", pt: "MLS" },
    c1: "#FF7A45",
    c2: "#8C3412",
  },
];

const MARKET = {
  es: "Ganador del partido",
  en: "Match winner",
  pt: "Vencedor da partida",
};

/** American moneyline -> decimal odds. */
export function moneylineToDecimal(ml) {
  const n = Number(ml);
  if (!Number.isFinite(n) || n === 0) return null;
  return n > 0 ? Number((1 + n / 100).toFixed(2)) : Number((1 + 100 / Math.abs(n)).toFixed(2));
}

/**
 * Implied probability of each outcome, de-vigged so the bookmaker margin is
 * removed and the three numbers add up to 100. This is the market consensus:
 * the share of the money the crowd is putting on each side.
 */
export function impliedProbabilities(odds) {
  if (!Array.isArray(odds) || odds.length < 2) return null;
  const inverses = odds.map((o) => (Number(o) > 1 ? 1 / Number(o) : 0));
  const total = inverses.reduce((a, b) => a + b, 0);
  if (!total) return null;
  const pct = inverses.map((v) => Math.round((v / total) * 100));
  pct[0] += 100 - pct.reduce((a, b) => a + b, 0);
  return pct;
}

const teamFrom = (competitor) => {
  const t = competitor?.team || {};
  return {
    code: t.abbreviation || (t.shortDisplayName || "?").slice(0, 3).toUpperCase(),
    es: t.shortDisplayName || t.displayName || "",
    en: t.shortDisplayName || t.displayName || "",
    pt: t.shortDisplayName || t.displayName || "",
    c1: t.color ? `#${t.color}` : "#334155",
    c2: t.alternateColor ? `#${t.alternateColor}` : "#0f172a",
    logo: t.logo || null,
  };
};

function normalize(event, league) {
  const comp = event?.competitions?.[0];
  if (!comp) return null;
  const state = comp.status?.type?.state;
  if (state !== "in" && state !== "pre") return null;

  const home = (comp.competitors || []).find((c) => c.homeAway === "home");
  const away = (comp.competitors || []).find((c) => c.homeAway === "away");
  if (!home || !away) return null;

  // ESPN exposes the same 1X2 prices in two shapes depending on the league.
  const book = (comp.odds || [])[0] || {};
  const line = (side) =>
    book[`${side}TeamOdds`]?.moneyLine ??
    book.moneyline?.[side]?.close?.odds ??
    book.moneyline?.[side]?.open?.odds;

  const odds = [
    moneylineToDecimal(line("home")),
    moneylineToDecimal(book.drawOdds?.moneyLine ?? book.moneyline?.draw?.close?.odds ?? book.moneyline?.draw?.open?.odds),
    moneylineToDecimal(line("away")),
  ];
  const hasOdds = odds.every((o) => Number.isFinite(o));

  const start = new Date(event.date || comp.date || comp.startDate);
  if (Number.isNaN(start.getTime())) return null;

  return {
    id: `espn-${event.id || comp.id}`,
    state,
    sport: "football",
    league: league.name,
    accent: league.c1,
    clock: state === "in" ? comp.status?.type?.shortDetail || comp.status?.displayClock || "LIVE" : "",
    score: [Number(home.score ?? 0), Number(away.score ?? 0)],
    teams: [teamFrom(home), teamFrom(away)],
    labels: ["1", "X", "2"],
    odds: hasOdds ? odds : null,
    probs: hasOdds ? impliedProbabilities(odds) : null,
    probsSource: hasOdds ? "market" : null,
    market: MARKET,
    start,
  };
}

async function fetchLeague(league) {
  const res = await fetch(`${BASE}/${league.slug}/scoreboard`, {
    headers: { Accept: "application/json" },
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`${league.slug}: ${res.status}`);
  const data = await res.json();
  return (data.events || [])
    .map((event) => normalize(event, league))
    .filter(Boolean);
}

async function fetchFeed() {
  const results = await Promise.allSettled(FEED_LEAGUES.map(fetchLeague));
  const seen = new Set();
  const rows = [];

  results.forEach((result) => {
    if (result.status !== "fulfilled") return;
    result.value.forEach((row) => {
      if (seen.has(row.id)) return;
      seen.add(row.id);
      rows.push(row);
    });
  });

  if (!rows.length) throw new Error("no fixtures");

  const byStart = (a, b) => a.start - b.start;
  const live = rows.filter((r) => r.state === "in").sort(byStart).slice(0, 14);
  const upcoming = rows
    .filter((r) => r.state === "pre" && r.start - Date.now() < 8 * 864e5)
    .sort(byStart)
    .slice(0, 26);

  return { live, upcoming, fetchedAt: Date.now() };
}

let cache = { data: null, at: 0, promise: null };
const TTL = 60_000;

export function loadFeed() {
  const fresh = cache.data && Date.now() - cache.at < TTL;
  if (fresh) return Promise.resolve(cache.data);
  if (cache.promise) return cache.promise;

  cache.promise = fetchFeed()
    .then((data) => {
      cache = { data, at: Date.now(), promise: null };
      return data;
    })
    .catch((error) => {
      cache.promise = null;
      throw error;
    });

  return cache.promise;
}

export function useSportsFeed() {
  const [state, setState] = useState({ status: "loading", live: [], upcoming: [], fetchedAt: 0 });
  const [nonce, setNonce] = useState(0);

  useEffect(() => {
    let alive = true;
    setState((prev) => ({ ...prev, status: prev.fetchedAt ? "refreshing" : "loading" }));

    loadFeed()
      .then((data) => {
        if (!alive) return;
        setState({ status: "ready", ...data });
      })
      .catch(() => {
        if (!alive) return;
        setState({ status: "error", live: [], upcoming: [], fetchedAt: 0 });
      });

    return () => {
      alive = false;
    };
  }, [nonce]);

  return { ...state, refresh: () => setNonce((n) => n + 1) };
}

export function kickoffTime(date, lang) {
  if (!(date instanceof Date)) return "";
  return new Intl.DateTimeFormat(localeOf(lang), {
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function dayBucket(date) {
  if (!(date instanceof Date)) return "other";
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const diff = Math.floor((new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime() - startOfToday) / 864e5);
  if (diff <= 0) return "today";
  if (diff === 1) return "tomorrow";
  return "other";
}
