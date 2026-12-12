import React from "react";

export default function Datenschutz() {
  return (
    <div className="legal-page">
      <main className="legal-main">
        <h2 className="legal-title">DATENSCHUTZ</h2>
        <div className="legal-content">
  <div>
    <h3 className="font-bold text-white mb-2">§1 Verantwortlicher</h3>
    <p>
      Verantwortlich für die Datenverarbeitung im Rahmen von Brawl Unity Arena (BUA) ist:
      <br />
      Scharky<br />
      Organisation: Lennart Wißkirchen
    </p>
  </div>

  <div>
    <h3 className="font-bold text-white mb-2">§2 Zweck der Datenverarbeitung</h3>
    <p>
      Die erhobenen Daten werden ausschließlich zur Durchführung und Organisation des Turniers verwendet.
    </p>
    <ul className="list-disc ml-6 mt-2 space-y-1">
      <li>Verwaltung von Teilnehmern</li>
      <li>Auswertung von Spielständen und Ergebnissen</li>
      <li>Anzeige von Statistiken</li>
    </ul>
    <p className="mt-2">Eine Weitergabe an Dritte erfolgt nicht.</p>
  </div>

  <div>
    <h3 className="font-bold text-white mb-2">§3 Erhobene Daten</h3>
    <p className="font-semibold mt-2">a) Discord Bot</p>
    <ul className="list-disc ml-6 space-y-1">
      <li>Discord User ID</li>
      <li>Benutzername</li>
      <li>Profilbild</li>
      <li>Befehle</li>
      <li>Server-Rollen</li>
      <li>Brawl Stars Player Tag</li>
    </ul>

    <p className="font-semibold mt-4">b) Supercell API</p>
    <ul className="list-disc ml-6 space-y-1">
      <li>Match-Statistiken</li>
      <li>Battlelog</li>
    </ul>
  </div>

  <div>
    <h3 className="font-bold text-white mb-2">§4 Speicherung</h3>
    <ul className="list-disc ml-6 space-y-1">
      <li>Server: Amazon Web Services (AWS)</li>
      <li>Speicherung bis spätestens 30.06.2026</li>
      <li>Löschung eine Woche nach Turnierende</li>
    </ul>
  </div>

  <div>
    <h3 className="font-bold text-white mb-2">§5 Rechtsgrundlage</h3>
    <ul className="list-disc ml-6 space-y-1">
      <li>Art. 6 Abs. 1 lit. b DSGVO</li>
      <li>Art. 6 Abs. 1 lit. f DSGVO</li>
    </ul>
  </div>

  <div>
    <h3 className="font-bold text-white mb-2">§6 Rechte</h3>
    <ul className="list-disc ml-6 space-y-1">
      <li>Auskunft</li>
      <li>Berichtigung</li>
      <li>Löschung</li>
      <li>Einschränkung</li>
    </ul>
  </div>

  <div>
    <h3 className="font-bold text-white mb-2">§7 Sicherheit</h3>
    <p>
      Es werden technische und organisatorische Maßnahmen getroffen, um Daten zu schützen.
    </p>
  </div>

  <div>
    <h3 className="font-bold text-white mb-2">§8 Änderungen</h3>
    <p>
      Änderungen sind jederzeit möglich.
    </p>
  </div>

  <p className="legal-stand">Stand: Dezember 2026</p>

        </div>
      </main>
    </div>
  );
}