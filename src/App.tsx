import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Trophy, Search, Crown, Video, Users, RefreshCw, CalendarDays, Handshake } from "lucide-react";
import { Routes, Route } from "react-router-dom";
import Impressum from "./pages/Impressum";
import Datenschutz from "./pages/datenschutz";
import Teilnahmebedingungen from "./pages/teilnahmebedingungen";
import Regelwerk from "./pages/regelwerk";
import TOS from "./pages/tos";
import BUA from "./pages/bua";
import NotFound from "./pages/404";
import MainLayout from "./layouts/MainLayout";

type Player = { id: string; name: string; points: number; rank?: number; lastUpdate?: string; avatar?: string };

function extractPlayers(payload: any): Player[] {
  if (payload?.error) throw new Error(String(payload.error));
  let source: any = payload;
  const arrayKeys = ["players", "leaderboard", "results", "users", "data"];
  for (let depth = 0; depth < 4 && source && !Array.isArray(source); depth++) {
    const nextKey = arrayKeys.find(key => source && source[key] !== undefined);
    if (nextKey) source = source[nextKey];
    else break;
  }
  if (!Array.isArray(source) && source && typeof source === "object") {
    const entries = Object.entries(source);
    if (!entries.length || entries.some(([, value]) => !value || (typeof value !== "object" && typeof value !== "number"))) return [];
    source = entries.map(([id, value]: [string, any]) => ({ id, ...(typeof value === "object" ? value : { points: value }) }));
  }
  if (!Array.isArray(source)) return [];
  return source.map((p: any, i: number) => {
    const wins = Number(p.win ?? p.wins ?? 0) || 0;
    const starWins = Number(p.starplayerWin ?? p.starplayer_win ?? 0) || 0;
    const starLosses = Number(p.starplayerLose ?? p.starplayer_lose ?? 0) || 0;
    const points = Number(p.points ?? p.score ?? p.totalPoints ?? p.total_points ?? (wins * 4 + starWins + starLosses * 2)) || 0;
    return {
      id: String(p.id ?? p.userId ?? p.user_id ?? p.tag ?? i),
      name: String(p.name ?? p.username ?? p.playerTag ?? p.player ?? "Unbekannt"),
      points,
      rank: Number(p.rank ?? p.position ?? i + 1),
      lastUpdate: String(p.lastUpdate ?? p.last_update ?? "Aktuell"),
      avatar: p.avatar ?? p.avatarUrl ?? p.avatar_url ?? undefined,
    };
  }).sort((a, b) => b.points - a.points).map((p, i) => ({ ...p, rank: i + 1 }));
}

function isFridayRefreshWindow(date = new Date()) {
  return date.getDay() === 5 && date.getHours() >= 19 && date.getHours() < 20;
}

function getNextSundayEight(now = new Date()) {
  const target = new Date(now);
  target.setHours(20, 0, 0, 0);
  const daysUntilSunday = (7 - now.getDay()) % 7;
  target.setDate(now.getDate() + (daysUntilSunday === 0 && now >= target ? 7 : daysUntilSunday));
  return target;
}

function useNextStartCountdown() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  const remaining = Math.max(0, getNextSundayEight(now).getTime() - now.getTime());
  const totalSeconds = Math.floor(remaining / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const parts = days > 0
    ? [`${days} ${days === 1 ? "Tag" : "Tage"}`, ...(hours > 0 ? [`${hours} Std.`] : [])]
    : [ ...(hours > 0 ? [`${hours} Std.`] : []), ...(minutes > 0 ? [`${minutes} Min.`] : []), `${seconds} Sek.` ];
  return parts.join(" ");
}

function Arena() {
  const countdown = useNextStartCountdown();
  const [players, setPlayers] = useState<Player[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [lastRefresh, setLastRefresh] = useState<Date | null>(null);

  const refreshPlayers = useCallback(async () => {
    try {
      const response = await fetch("/api/bua", { cache: "no-store" });
      if (!response.ok) throw new Error(`Server antwortete mit HTTP ${response.status}`);
      const payload = await response.json();
      const nextPlayers = extractPlayers(payload);
      if (!nextPlayers.length && !(Array.isArray(payload) && payload.length === 0)) {
        throw new Error("Die API-Antwort enthält keine erkennbare Spielerliste.");
      }
      setPlayers(nextPlayers);
      setLastRefresh(new Date());
    } catch (e) {
      setPlayers([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshPlayers();
    const timer = window.setInterval(() => {
      if (isFridayRefreshWindow()) refreshPlayers();
    }, 60_000);
    return () => window.clearInterval(timer);
  }, [refreshPlayers]);

  const filteredPlayers = useMemo(() => players.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase())), [players, searchTerm]);

  return (
    <main className="arena-main max-w-7xl mx-auto px-6 py-10">
      <section className="hero-section">
        <div className="hero-logo-wrap"><img src="/bua.webp" alt="Brawl Unity Arena" className="hero-logo" /></div>
        <div className="hero-copy">
          <h1 className="hero-title"><span>Die Arena</span><span className="hero-title-accent">ruft</span></h1>
          <div className="prize-pool-total">Gesamtpreispool: 200 €</div>
          <div className="hero-countdown">Start am 24.01.2027</div>
          <div className="hero-links">
            <a href="https://www.twitch.tv/fruchtmixer" target="_blank" rel="noreferrer"><Video size={17} /> Fruchtmixer</a>
            <a href="https://www.twitch.tv/nonoball_myd" target="_blank" rel="noreferrer"><Video size={17} /> nonoball_myd</a>
            <a href="https://discord.gg/invite/TQKugEznYa" target="_blank" rel="noreferrer"><Users size={17} /> BUA Discord</a>
            <a href="https://www.fnrs.at/" target="_blank" rel="noreferrer"><Users size={17} /> Fenris Gaming</a>
          </div>
        </div>
      </section>

      <section className="prize-grid" aria-label="Preisgelder der Turnierphase">
        {[{ place: "1. Platz · Turnierphase", amount: "60,00 € + Matcherino Pin", tone: "gold" }, { place: "2. Platz · Turnierphase", amount: "45,00 €", tone: "silver" }, { place: "3. Platz · Turnierphase", amount: "30,00 €", tone: "bronze" }].map(item => (
          <div className={`prize-card ${item.tone}`} key={item.place}>
            <div><span>{item.place}</span><strong>{item.amount}</strong></div><Trophy size={24} />
          </div>
        ))}
      </section>

      <section className="leaderboard-section">
        <div className="leaderboard-heading">
          <div><h2>Bestenliste</h2><p className="refresh-caption"> {lastRefresh ? `Letzte Aktualisierung: ${lastRefresh.toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}` : ""}</p></div>
          <label className="search-box"><Search size={18} /><input value={searchTerm} onChange={e => setSearchTerm(e.target.value)} placeholder="Suche deinen Namen ..." /></label>
        </div>
        <div className="leaderboard-table">
          <div className="table-head"><span>Rang</span><span>Spieler</span><span>Punkte</span><span>Change</span></div>
          <div className="table-body">
            {loading ? <div className="table-empty">Daten werden geladen ...</div> : filteredPlayers.length === 0 ? <div className="table-empty">Keine Daten verfügbar</div> : filteredPlayers.map((player, index) => {
              const rank = index + 1;
              return <div className="player-row" key={player.id}>
                <div className={`player-rank rank-${rank <= 3 ? rank : "other"}`}>#{String(rank).padStart(2, "0")}{rank === 1 && <Crown size={15} fill="currentColor" />}</div>
                <div className="player-identity"><img src={player.avatar || "https://cdn.discordapp.com/embed/avatars/0.png"} alt="" /><strong>{player.name}</strong></div>
                <strong className="player-points">{player.points.toLocaleString("de-DE")}</strong>
                <span className="player-update">{player.lastUpdate || "Aktuell"}</span>
              </div>;
            })}
          </div>
        </div>
      </section>
      <section className="arena-info-grid" aria-label="Turnierinformationen">
        <article className="arena-info-card">
          <div className="arena-info-heading"><RefreshCw size={23} /><h3>Starta am</h3></div>
          <strong>24.01.2027</strong>
        </article>
        <article className="arena-info-card">
          <div className="arena-info-heading"><Handshake size={23} /><h3>Danke für's</h3></div>
          <strong>fördern von BUA 3 durch <a href="https://www.fnrs.at/" target="_blank" rel="noreferrer">Fenris Gaming</a></strong>
        </article>
      </section>
    </main>
  );
}

export default function App() {
  return <MainLayout><Routes>
    <Route path="/" element={<Arena />} />
    <Route path="/impressum" element={<Impressum />} />
    <Route path="/datenschutz" element={<Datenschutz />} />
    <Route path="/teilnahmebedingungen" element={<Teilnahmebedingungen />} />
    <Route path="/regelwerk" element={<Regelwerk />} />
    <Route path="/tos" element={<TOS />} />
    <Route path="/bua" element={<BUA />} />
    <Route path="*" element={<NotFound />} />
  </Routes></MainLayout>;
}
