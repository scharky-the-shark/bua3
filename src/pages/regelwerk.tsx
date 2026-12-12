import React from "react";

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div>
    <h3 className="font-bold text-white mb-2">{title}</h3>
    {children}
  </div>
);

export default function Regelwerk() {
  return (
    <main className="legal-page legal-main">
        <h2 className="legal-title">
          REGELWERK BUA 3
        </h2>
      <div className="legal-content">
        <Section title="Anmeldung">
          <ul className="list-disc ml-6 space-y-1">
            <li>Für jeden Spieltag müsst ihr euch neu anmelden.</li>
            <li>Eine Anmeldung gilt nur für den jeweiligen Spieltag.</li>
            <li>Anmeldezeitraum: Montag 10:00 Uhr bis Freitag 17:00 Uhr.</li>
            <li>Nicht erscheinen trotz Anmeldung = Ban für 1 Spieltag.</li>
            <li>1 Stunde vorher abmelden (am Spieltag) = 6 Punkte Abzug.</li>
            <li>Anmeldung erfolgt über den Discordserver.</li>
          </ul>
        </Section>

        <Section title="Team-Zusammensetzung">
          <ul className="list-disc ml-6 space-y-1">
            <li>Teams werden komplett zufällig ausgelost.</li>
            <li>Du bekommst jeden Spieltag neue Teammates.</li>
          </ul>
        </Section>

        <Section title="Punktvergabe">
          <p>Jeder Spieler erhält individuell Punkte.</p>
          <div className="points-table">
            <div><strong>Ergebnis</strong><strong>Punkte</strong></div>
            <div><span>Sieg</span><b>+4 Punkte</b></div>
            <div><span>Lose</span><b>+0 Punkte</b></div>
          </div>
        </Section>

        <Section title="Spieltage">
          <ul className="list-disc ml-6 space-y-1">
            <li>Pro Spieltag spielst du mit deinem Team 3 Games (Best of 3) gegen 3 verschiedene Teams.</li>
            <li>Deine Gegner werden dir vorab mitgeteilt.</li>
            <li>Auch die Reihenfolge ist vorher bekannt.</li>
            <li>Spielplan und Teammates bekommst du Freitagabend.</li>
            <li>Spieltage finden immer <strong>sonntags um 20 Uhr</strong> statt.</li>
          </ul>
        </Section>

        <Section title="Ligaphase">
          <ul className="list-disc ml-6 space-y-1">
            <li>Die Ligaphase geht von Spieltag 1 bis Spieltag 6.</li>
            <li>Du hast 6 Spieltage, um Punkte zu sammeln.</li>
            <li>Alle Teilnehmer kommen in eine Liga-Tabelle (Sortierung nach Punkten).</li>
            <li>Die Top 24 nach Spieltag 6 kommen in die Turnierphase.</li>
            <li>Bei Punktgleichstand gibt es ein Piper 1v1 (Best of 3) zwischen den betroffenen Spielern.</li>
            <li>Die Tabelle wird live auf der BUA-Website aktualisiert.</li>
          </ul>
          <p className="mt-3"><strong>Preisgeld am Ende der Ligaphase:</strong></p>
          <ul className="list-disc ml-6 space-y-1">
            <li>Platz 1: 25 €</li>
            <li>Platz 2: 20 €</li>
            <li>Platz 3: 10 €</li>
            <li>Platz 4: 5 €</li>
            <li>Platz 5: 5 €</li>
          </ul>
        </Section>

        <Section title="Letzter Spieltag / Turnierphase">
          <ul className="list-disc ml-6 space-y-1">
            <li>Am letzten Spieltag werden alle Spieler von Platz 24 bis 1 in ein Topfsystem eingeteilt, aus dem möglichst ausgeglichene Teams zusammengesetzt werden.</li>
            <li>Mit diesem Team spielt ihr das komplette Turnier.</li>
          </ul>
          <p className="mt-3"><strong>Preisverteilung im Gewinnerteam</strong></p>
          <ul className="list-disc ml-6 space-y-1">
            <li><strong>1. Platz Turnierphase (60 €):</strong> 20 € für jeden Spieler + Matcherino Pin.</li>
            <li><strong>2. Platz Turnierphase (45 €):</strong> 15 € für jeden Spieler.</li>
            <li><strong>3. Platz Turnierphase (30 €):</strong> 10 € für jeden Spieler.</li>
          </ul>
          <ul className="list-disc ml-6 space-y-1">
            <li>Der Turnierverlauf ist klassisch: Viertelfinale → Halbfinale → Finale.</li>
            <li>Die Top 24 müssen sich erneut anmelden. Wenn nicht, rückt der nächste Platz darunter nach.</li>
          </ul>
        </Section>

        <Section title="Team-Chats">
          <ul className="list-disc ml-6 space-y-1">
            <li>Ihr bekommt einen Text-Chat für euer Team auf diesem Server.</li>
            <li>Unter dem Team-Chat gibt es einen weiteren Kanal, in dem Screenshots vom Kampflog oder von den Runden als Nachweis des Siegers eingereicht werden.</li>
            <li>Wer Screenshots zu spät oder gar nicht einreicht, erhält 2 Punkte Abzug pro fehlendem Screenshot.</li>
          </ul>
        </Section>

        <Section title="Preisgeld">
          <ul className="list-disc ml-6 space-y-1">
            <li>Insgesamt werden 200 € Preisgeld ausgeschüttet.</li>
            <li>Das gesamte Event wird von <strong>Fenris</strong> gesponsert, ebenso der Matcherino Pin. Vielen Dank an Fenris, die das Event ermöglichen!</li>
          </ul>
        </Section>

        <Section title="Dauer">
          <ul className="list-disc ml-6 space-y-1">
            <li>Start Ligaphase: 24.01.2027</li>
            <li>Ende Ligaphase: 28.02.2027</li>
            <li>Turnierphase: 07.03.2027</li>
          </ul>
        </Section>

        <Section title="Übertragung & Streaming">
          <ul className="list-disc ml-6 space-y-1">
            <li>Alle Spieltage werden von den BUA-Hosts auf Twitch gecastet.</li>
            <li>Nicht jedes Spiel wird gezeigt.</li>
            <li>Ihr dürft selbst streamen, wenn eure Teammates zustimmen.</li>
            <li>Offizielle Streaming-Kanäle: <a href="https://www.twitch.tv/fruchtmixer" target="_blank" rel="noreferrer">Fruchtmixer</a> und <a href="https://www.twitch.tv/nonoball_myd" target="_blank" rel="noreferrer">nonoball_myd</a>.</li>
          </ul>
        </Section>

        <Section title="Geldübergabe">
          <ul className="list-disc ml-6 space-y-1">
            <li>Preisgelder werden über Karten oder Überweisung ausgezahlt.</li>
            <li>Wenn ihr nicht aus Deutschland kommt, meldet euch bitte vorher.</li>
          </ul>
        </Section>

        <Section title="Fragen">
          <p>Bei Fragen wendet euch jederzeit an die BUA-Hosts und erstellt ein Ticket. Wir versuchen, euch schnellstmöglich weiterzuhelfen.</p>
          <p className="mt-3">Kontakt: <a href="mailto:contact@bua3.de">contact@bua3.de</a></p>
        </Section>
      </div>
    </main>
  );
}
