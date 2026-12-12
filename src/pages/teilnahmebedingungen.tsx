import React from "react";
import { Users, Mail, MapPin } from "lucide-react";


export default function Teilnahmebedingungen() {
  return (
    <div className="legal-page">

      {/* CONTENT */}
      <main className="legal-main">
        <h2 className="legal-title">
          REGELWERK BUA 3
        </h2>

        <div className="legal-content">

          <div>
            <h3 className="font-bold text-white mb-2">§1 Teilnahmeberechtigung</h3>
            <p>Die Teilnahme am Turnier ist nur unter folgenden Voraussetzungen möglich:</p>
            <ul className="list-disc ml-6 space-y-1">
              <li>Mindestalter von 13 Jahren</li>
              <li>Wohnsitz in Deutschland, Österreich oder der Schweiz</li>
              <li>Mitglied im BUA Discord Server</li>
              <li>Kein aktiver Twitch-Bann bei mindestens einem der Veranstalter</li>
              <li>Gültiger Brawl Stars Account</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-white mb-2">§2 Anmeldung</h3>
            <p>Die Anmeldung erfolgt ausschließlich über den offiziellen BUA Discord Server.</p>
            <p>Mit der Anmeldung bestätigen die Teilnehmer:</p>
            <ul className="list-disc ml-6 mt-2 space-y-1">
              <li>Akzeptanz der Teilnahmebedingungen</li>
              <li>Akzeptanz des Regelwerks</li>
              <li>Akzeptanz der Datenschutzerklärung</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-white mb-2">§3 Pflichten</h3>
            <p>Teilnehmer verpflichten sich:</p>
            <ul className="list-disc ml-6 space-y-1">
              <li>Wahrheitsgemäße Angaben zu machen</li>
              <li>Erreichbarkeit während des Turniers</li>
              <li>Stabile Internetverbindung</li>
              <li>Aktuelle Spielversion zu nutzen</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-white mb-2">§4 Ausschluss</h3>
            <p>Die Veranstalter behalten sich das Recht vor, Teilnehmer jederzeit auszuschließen, insbesondere bei: </p>
            <ul className="list-disc ml-6 space-y-1">
              <li>Regelwerkverstöße</li>
              <li>Cheating oder unsportlichem Verhalten</li>
              <li>Falsche Angaben</li>
              <li>Toxischms oder unangemessenem Verhalten</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-white mb-2">§5 Kein Anspruch</h3>
            <p>Es besteht kein Anspruch auf:</p>
            <ul className="list-disc ml-6 space-y-1">
              <li>einen Startplatz im Turnier</li>
              <li>bestimmte Platzierungen</li>
              <li>Auszahlung oder Übergabe von Gewinnen bei Regelverstoß oder Ausschluss </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-white mb-2">§6 Turnierdurchführung</h3>
            <p>Die Veranstalter behalten sich vor: </p>
            <ul className="list-disc ml-6 space-y-1">
              <li>Anpassung des Ablaufs zu ändern</li>
              <li>Termine zu verschieben</li>
              <li>Spieltage abzusagen</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-white mb-2">§7 Haftung</h3>
            <p>Keine Haftung für technische Probleme, Verbindungsabbrüche oder Datenverluste.</p>
          </div>

          <div>
            <h3 className="font-bold text-white mb-2">§8 Schlussbestimmungen</h3>
            <p>Sollten einzelne Bestimmungen unwirksam sein, bleiben die übrigen unberührt.</p>
          </div>

          <p className="legal-stand">Stand: Dezember 2026</p>

        </div>
      </main>

    </div>
  );
}