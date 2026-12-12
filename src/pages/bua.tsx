import React from "react";
import { Users, Mail, MapPin, User, Trophy, Handshake, Calendar } from "lucide-react";


export default function Impressum() {
  return (
    <div className="min-h-screen bg-transparent text-white font-sans overflow-x-hidden">

      {/* BACKGROUND */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-secondary/10 blur-[120px] rounded-full" />
      </div>

      {/* CONTENT */}
      {/* CONTENT */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 py-12 space-y-12">

        {/* TITLE */}
        <div className="text-center">
          <h2 className="page-title text-5xl font-black italic text-outline">
            WAS IST BUA?
          </h2>
        </div>

        {/* INFO BOXEN */}
        <div className="grid md:grid-cols-3 gap-6">

          {/* Was ist BUA */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
            <Users className="mb-4 text-primary" />
            <h3 className="text-xl font-black uppercase mb-3">
              Was ist BUA?
            </h3>
            <p className="text-white/70">
              Brawl Unity Arena ist ein Community-Turnier für Brawl Stars. Die aktuelle Ausgabe ist die 3. Liga.
              Spieler treten in mehreren Matches gegeneinander an und sammeln Punkte
              für die Bestenliste. Am Ende entscheidet der Punktestand über die
              Gewinner des Gesamtpreispools von 200 € und die besten 24 Spieler qualifizieren sich für die Turnierphase.
            </p>
          </div>

          {/* Anmeldung */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
            <Users className="mb-4 text-secondary" />
            <h3 className="text-xl font-black uppercase mb-3">
              Wie melde ich mich an?
            </h3>
            <p className="text-white/70">
              Die Anmeldung erfolgt über den offiziellen BUA-Anmeldekanal. Für Fragen erreicht ihr die BUA-Hosts über contact@bua3.de.
              Dort werden alle News angekündigt und Teilnehmer
              können sich direkt registrieren.
            </p>
          </div>

          {/* Wann */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
            <Calendar className="mb-4 text-primary" />
            <h3 className="text-xl font-black uppercase mb-3">
              Wann ist das?
            </h3>
            <p className="text-white/70">
              Spieltage finden in der Regel sonntags um 20 Uhr statt.
              Änderungen werden über die offiziellen BUA-Kanäle bekanntgegeben.
            </p>
          </div>

        </div>

        {/* BUA V1 */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-10 space-y-6">

          <h3 className="text-2xl font-black uppercase flex items-center gap-3">
            <Trophy /> BUA V1
          </h3>

          <div className="grid md:grid-cols-3 gap-6">

            <div>
              <h4 className="font-black uppercase mb-2">Gewinner</h4>
              <p className="text-white/70">
                Platz 1 Ligaphase: Cabuz<br/>
                Platz 1 Turnierphase: Firefly, LewXn, Marc
              </p>
            </div>

            <div>
              <h4 className="font-black uppercase mb-2">Statistiken</h4>
              <p className="text-white/70">
                Teilnehmer: 86<br/>
                Höchste Teilehmerzahl: 47<br/>
                Durchschnittliche Anzahl Teilnehmende: 36
              </p>
            </div>

            <div>
              <h4 className="font-black uppercase mb-2">Was sich geändert hat</h4>
              <p className="text-white/70">
                Neues Regelwerk, neue Punktevergabe
                und Live-Leaderboard, eigene Website, vereinfachtes Anmelden.
              </p>
            </div>

          </div>

        </div>

        {/* SPONSOREN */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-10">

          <h3 className="text-2xl font-black uppercase flex items-center gap-3 mb-6">
            <Handshake /> Unsere Sponsoren
          </h3>

      <div
        className="bg-black/30 border border-white/10 rounded-xl p-6 transition-all"
        style={{
          boxShadow: "0 0 18px rgba(120,145,220,0.16)"
        }}
      >
      <h4
        className="font-black uppercase mb-2 text-[#c1bdff]"
        style={{
          textShadow: "0 0 10px rgba(125,145,220,0.22)"
        }}
      >
        Fenris Gaming — EMEA Esports
      </h4>

      <div className="text-white/80 text-sm space-y-1">
        <a
          href="https://www.fnrs.at/"
          className="block hover:text-[#c1bdff] transition-colors"
        >
          Fenris Gaming
        </a>

        <a
          href="mailto:contact@bua3.de"
          className="block hover:text-[#c1bdff] transition-colors"
        >
          Kontakt
        </a>
      </div>
      </div>

        </div>

      </main>

    </div>
  );
}