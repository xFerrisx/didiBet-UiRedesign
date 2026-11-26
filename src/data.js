export const navItems = [
  { key: "nav.sports", href: "#live", active: true },
  { key: "nav.live", href: "#live", live: true },
  { key: "nav.casino", href: "#casino" },
  { key: "nav.liveCasino", href: "#casino-live" },
  { key: "nav.esports", href: "#featured" },
  { key: "nav.promos", href: "#promos" },
];

export const heroSlides = [
  {
    kicker: { es: "BONO DE BIENVENIDA", en: "WELCOME BONUS" },
    title: { es: "100% hasta", en: "100% up to" },
    amount: { es: "$500.000", en: "$500,000" },
    sub: {
      es: "Duplica tu primer depósito y empieza con ventaja. Mínimo $20.000.",
      en: "Double your first deposit and start ahead. Minimum $20,000.",
    },
    cta: { es: "Reclamar bono", en: "Claim bonus" },
    cta2: { es: "Ver condiciones", en: "See terms" },
  },
  {
    kicker: { es: "COMBO BOOST", en: "COMBO BOOST" },
    title: { es: "Sube tus", en: "Raise your" },
    amount: { es: "cuotas +25%", en: "odds +25%" },
    sub: {
      es: "Combina 4 eventos o más y multiplica automáticamente tu ganancia potencial.",
      en: "Combine 4 events or more and automatically multiply your potential return.",
    },
    cta: { es: "Crear combinada", en: "Build accumulator" },
    cta2: { es: "Cómo funciona", en: "How it works" },
  },
  {
    kicker: { es: "TORNEO DE SLOTS", en: "SLOTS TOURNAMENT" },
    title: { es: "Reparte", en: "Share" },
    amount: { es: "$50.000.000", en: "$50,000,000" },
    sub: {
      es: "Gira, suma puntos y entra en el ranking semanal de los mejores jugadores.",
      en: "Spin, stack points and climb the weekly leaderboard.",
    },
    cta: { es: "Ver torneo", en: "View tournament" },
    cta2: { es: "Ver ranking", en: "View ranking" },
  },
];

export const trustItems = ["hero.trust1", "hero.trust2", "hero.trust3"];

export const tickerItems = [
  { home: "ESP", away: "ENG", score: "2-1", price: "1.85", up: true, min: "67'" },
  { home: "POR", away: "DEN", score: "1-0", price: "1.42", up: true, min: "52'" },
  { home: "NOR", away: "WAL", score: "0-0", price: "1.95", up: false, min: "24'" },
  { home: "LAL", away: "BOS", score: "78-82", price: "2.10", up: false, min: "Q4" },
  { home: "RIV", away: "BOC", score: "1-1", price: "2.35", up: true, min: "71'" },
  { home: "MCI", away: "NAP", score: "3-0", price: "1.12", up: true, min: "88'" },
];

export const sports = [
  { id: "all", es: "Todo", en: "All", count: 148 },
  { id: "football", es: "Fútbol", en: "Football", count: 96 },
  { id: "basket", es: "Baloncesto", en: "Basketball", count: 22 },
  { id: "tennis", es: "Tenis", en: "Tennis", count: 14 },
  { id: "esports", es: "E-Sports", en: "E-Sports", count: 9 },
  { id: "baseball", es: "Béisbol", en: "Baseball", count: 5 },
  { id: "f1", es: "Fórmula 1", en: "Formula 1", count: 2 },
];

const t = (name, code, c1, c2, en) => ({ name, en: en || name, code, c1, c2 });

const SPAIN = t("España", "ESP", "#C8102E", "#6E0A1B", "Spain");
const ENGLAND = t("Inglaterra", "ENG", "#1B3A6B", "#0B1B33", "England");
const PORTUGAL = t("Portugal", "POR", "#0B6B3A", "#04351D");
const DENMARK = t("Dinamarca", "DEN", "#A6111F", "#5C0912", "Denmark");
const NORWAY = t("Noruega", "NOR", "#B3122B", "#5A0915", "Norway");
const WALES = t("Gales", "WAL", "#1E7A46", "#0B3A21", "Wales");
const LAKERS = t("Lakers", "LAL", "#552583", "#2B1245");
const CELTICS = t("Celtics", "BOS", "#0C7A3B", "#063D1D");
const RIVER = t("River Plate", "RIV", "#C8102E", "#6B0817");
const BOCA = t("Boca Juniors", "BOC", "#0B3C8C", "#061F49");
const MADRID = t("Real Madrid", "RMA", "#D9DDE4", "#6B727E");
const CITY = t("Man City", "MCI", "#4C9FDD", "#1B4C70");
const BARCA = t("Barcelona", "BAR", "#9E1B4F", "#4A0C25");
const ATLETI = t("Atlético", "ATM", "#C8102E", "#5E0815");
const INTER = t("Inter", "INT", "#1560AB", "#0A3057");
const MILAN = t("Milan", "MIL", "#B01324", "#540912");
const FLAMENGO = t("Flamengo", "FLA", "#B5121B", "#54080C");
const PALMEIRAS = t("Palmeiras", "PAL", "#0C6B3D", "#05341D");

export const liveMatches = [
  {
    id: "l1",
    sport: "football",
    league: { es: "UEFA Nations League", en: "UEFA Nations League" },
    clock: "67'",
    score: [2, 1],
    teams: [SPAIN, ENGLAND],
    labels: ["1", "X", "2"],
    odds: [1.85, 3.55, 4.2],
    market: { es: "Ganador del partido", en: "Match winner" },
  },
  {
    id: "l2",
    sport: "football",
    league: { es: "UEFA Nations League", en: "UEFA Nations League" },
    clock: "52'",
    score: [1, 0],
    teams: [PORTUGAL, DENMARK],
    labels: ["1", "X", "2"],
    odds: [1.42, 4.35, 6.8],
    market: { es: "Ganador del partido", en: "Match winner" },
  },
  {
    id: "l3",
    sport: "football",
    league: { es: "UEFA Nations League", en: "UEFA Nations League" },
    clock: "24'",
    score: [0, 0],
    teams: [NORWAY, WALES],
    labels: ["1", "X", "2"],
    odds: [1.95, 3.3, 3.75],
    market: { es: "Ganador del partido", en: "Match winner" },
  },
  {
    id: "l4",
    sport: "basket",
    league: { es: "NBA · Temporada regular", en: "NBA · Regular season" },
    clock: "Q4 04:12",
    score: [78, 82],
    teams: [LAKERS, CELTICS],
    labels: ["W1", "W2"],
    odds: [2.1, 1.68],
    market: { es: "Ganador del partido", en: "Match winner" },
  },
  {
    id: "l5",
    sport: "football",
    league: { es: "Liga Profesional", en: "Liga Profesional" },
    clock: "71'",
    score: [1, 1],
    teams: [RIVER, BOCA],
    labels: ["1", "X", "2"],
    odds: [2.35, 3.1, 2.9],
    market: { es: "Ganador del partido", en: "Match winner" },
  },
];

export const featuredMatches = [
  {
    id: "f1",
    league: { es: "UEFA Champions League", en: "UEFA Champions League" },
    time: "21:00",
    teams: [MADRID, CITY],
    odds: [2.45, 3.4, 2.7],
    labels: ["1", "X", "2"],
    accent: "#FF6A00",
  },
  {
    id: "f2",
    league: { es: "LaLiga", en: "LaLiga" },
    time: "22:00",
    teams: [BARCA, ATLETI],
    odds: [1.72, 3.8, 4.6],
    labels: ["1", "X", "2"],
    accent: "#FFD24A",
  },
  {
    id: "f3",
    league: { es: "Serie A", en: "Serie A" },
    time: "20:45",
    teams: [INTER, MILAN],
    odds: [2.05, 3.25, 3.5],
    labels: ["1", "X", "2"],
    accent: "#4C9FDD",
  },
  {
    id: "f4",
    league: { es: "Copa Libertadores", en: "Copa Libertadores" },
    time: "23:00",
    teams: [FLAMENGO, PALMEIRAS],
    odds: [2.6, 3.0, 2.85],
    labels: ["1", "X", "2"],
    accent: "#22E06B",
  },
];

export const boostPick = {
  id: "boost-1",
  tag: { es: "Selección destacada", en: "Featured pick" },
  title: { es: "Nacional gana el clásico", en: "Nacional wins the derby" },
  market: { es: "Ganador del partido", en: "Match winner" },
  was: 1.95,
  now: 2.4,
  pct: "+23%",
};

export const comboPicks = [
  {
    id: "c1",
    match: "España — Inglaterra",
    market: { es: "Ambos equipos anotan: Sí", en: "Both teams to score: Yes" },
    odds: 1.8,
  },
  {
    id: "c2",
    match: "Real Madrid — Man City",
    market: { es: "Más de 2.5 goles", en: "Over 2.5 goals" },
    odds: 1.72,
  },
  {
    id: "c3",
    match: "Inter — Milan",
    market: { es: "Más de 8.5 córners", en: "Over 8.5 corners" },
    odds: 1.9,
  },
];

export const leagues = [
  { es: "LaLiga", en: "LaLiga", events: 380, c1: "#FFB020", c2: "#FF6A00" },
  { es: "Premier League", en: "Premier League", events: 412, c1: "#8F6BFF", c2: "#4A2BA8" },
  { es: "Serie A", en: "Serie A", events: 356, c1: "#4C9FDD", c2: "#14507F" },
  { es: "Bundesliga", en: "Bundesliga", events: 301, c1: "#FF5A6A", c2: "#8C1220" },
  { es: "Ligue 1", en: "Ligue 1", events: 289, c1: "#22E06B", c2: "#0B6B34" },
  { es: "Champions", en: "Champions", events: 128, c1: "#5B8CFF", c2: "#1E2C8C" },
  { es: "Libertadores", en: "Libertadores", events: 96, c1: "#FFD24A", c2: "#A66A00" },
  { es: "Liga BetPlay", en: "Liga BetPlay", events: 214, c1: "#FF7A45", c2: "#8C3412" },
];

export const promoTiles = [
  {
    badge: { es: "SEGURO", en: "INSURANCE" },
    title: { es: "Seguro de combinada", en: "Acca insurance" },
    body: {
      es: "Si falla una sola selección, te devolvemos el importe de tu apuesta.",
      en: "If a single leg lets you down, we refund your stake.",
    },
    theme: "orange",
  },
  {
    badge: { es: "TOP", en: "TOP" },
    title: { es: "Tiros de la semana", en: "Shots of the week" },
    body: {
      es: "Acierta 5 tiros libres y reparte $2.000.000 en premios.",
      en: "Hit 5 free kicks and share a $2,000,000 prize pool.",
    },
    theme: "teal",
  },
  {
    badge: { es: "BONO", en: "BONUS" },
    title: { es: "Invita y gana", en: "Refer & earn" },
    body: {
      es: "Trae a un amigo y recibe $50.000 en bonos cuando apueste.",
      en: "Bring a friend and get $50,000 in bonuses once they bet.",
    },
    theme: "violet",
  },
];

export const casinoTabs = [
  { id: "popular", es: "Populares", en: "Popular" },
  { id: "crash", es: "Crash", en: "Crash" },
  { id: "new", es: "Nuevos", en: "New" },
  { id: "bonus", es: "Compra de bono", en: "Buy bonus" },
];

export const casinoGames = [
  {
    id: "g1",
    name: "Prisma Rush",
    provider: "NovaPlay",
    badge: "x10.000",
    g: ["#FF8A1F", "#B8241B"],
    tag: "popular",
  },
  {
    id: "g2",
    name: "Neon Fruits",
    provider: "SpinForge",
    badge: "TOP",
    g: ["#FF4D8D", "#6A0F5C"],
    tag: "popular",
  },
  {
    id: "g3",
    name: "Skyfall",
    provider: "ArcadeOne",
    badge: "HOT",
    g: ["#4C9FDD", "#123B66"],
    tag: "crash",
  },
  {
    id: "g4",
    name: "Book of Nile",
    provider: "PixelBet",
    badge: "x5.000",
    g: ["#D9A32B", "#6B3A06"],
    tag: "popular",
  },
  {
    id: "g5",
    name: "Coin Mine",
    provider: "NovaPlay",
    badge: "NUEVO",
    g: ["#22C58B", "#0A4A38"],
    tag: "new",
  },
  {
    id: "g6",
    name: "Candy Cove",
    provider: "SpinForge",
    badge: "x8.000",
    g: ["#B07CFF", "#3E1570"],
    tag: "new",
  },
  {
    id: "g7",
    name: "Crash X",
    provider: "ArcadeOne",
    badge: "LIVE",
    g: ["#FF5A6A", "#5C0B16"],
    tag: "crash",
  },
  {
    id: "g8",
    name: "Wheel of Gold",
    provider: "PixelBet",
    badge: "BONUS",
    g: ["#FFC94A", "#8C4A00"],
    tag: "bonus",
  },
  {
    id: "g9",
    name: "Lucky Panda",
    provider: "NovaPlay",
    badge: "x3.000",
    g: ["#5B8CFF", "#17206B"],
    tag: "popular",
  },
  {
    id: "g10",
    name: "Jet Rush",
    provider: "ArcadeOne",
    badge: "HOT",
    g: ["#FF7A45", "#4A1206"],
    tag: "crash",
  },
];

export const liveCasinoGames = [
  { id: "lc1", name: "Ruleta en Español", provider: "LiveOne", g: ["#B5121B", "#42060A"] },
  { id: "lc2", name: "Blackjack VIP", provider: "LiveOne", g: ["#0C6B3D", "#04331C"] },
  { id: "lc3", name: "Speed Bacará", provider: "LiveOne", g: ["#1560AB", "#082642"] },
  { id: "lc4", name: "Crazy Wheel", provider: "LiveOne", g: ["#7A2BC4", "#2C0C4A"] },
  { id: "lc5", name: "Dragon Tiger", provider: "LiveOne", g: ["#C87A0A", "#4A2B02"] },
];

export const jackpots = [
  { label: "Mega", value: 1331842 },
  { label: "Major", value: 40210 },
  { label: "Minor", value: 2804 },
  { label: "Mini", value: 378 },
];

export const leaderboard = [
  { id: "353***82", points: 182400, you: false },
  { id: "343***28", points: 149800, you: false },
  { id: "299***39", points: 121000, you: true },
  { id: "412***07", points: 96400, you: false },
];

export const teamName = (team, lang) => (lang === "en" ? team.en || team.name : team.name);
