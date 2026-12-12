import React from "react";
import { Link } from "react-router-dom";


export default function Impressum() {
  return (
    <div className="legal-page">

{/* CONTENT */}
      <main className="legal-main">
        <h2 className="legal-title">
          NUTZUNGSBEDINGUNGEN
        </h2>

        <div className="legal-content">

          {/* §1 */}
          <div>
            <h3 className="font-bold text-white mb-2">§1 Geltungsbereich</h3>
            <p>a) Diese Nutzungsbedingungen gelten für die gesamte Plattform von Brawl Unity Arena (BUA), einschließlich:</p>
            <ul className="list-disc ml-6 space-y-1">
              <li>Discord Server</li>
              <li>Discord Bot</li>
              <li>Website / Dashboard</li>
              <li>Turnierbetrieb</li>
            </ul>
            <p>Mit der Nutzung eines dieser Dienste erklärst du dich mit diesen Bedingungen einverstanden.</p>

            <p className="mt-3">b) Veranstalter von Brawl Unity Arena (BUA) ist:</p>
            <p>Lennart Wißkirchen</p>
            <p>Kontakt: contact@bua3.de</p>
          </div>

          {/* §2 */}
          <div>
            <h3 className="font-bold text-white mb-2">§2 Teilnahme & Zugang</h3>
            <ul className="list-disc ml-6 space-y-1">
              <li>Die Nutzung ist nur mit einem gültigen Discord-Account erlaubt</li>
              <li>Mindestalter: 13 Jahre</li>
              <li>Das Umgehen von Sperren ist untersagt</li>
              <li>Multiaccounts sowie Account-Sharing sind verboten</li>
            </ul>
          </div>

          {/* §3 */}
          <div>
            <h3 className="font-bold text-white mb-2">§3 Nutzung der Plattform</h3>
            <p>Es besteht kein Anspruch auf:</p>
            <ul className="list-disc ml-6 space-y-1">
              <li>Verfügbarkeit der Dienste</li>
              <li>bestimmte Funktionen oder Inhalte</li>
            </ul>

            <p className="mt-2">Die Veranstalter behalten sich vor:</p>
            <ul className="list-disc ml-6 space-y-1">
              <li>Funktionen zu ändern</li>
              <li>Systeme einzuschränken oder einzustellen</li>
              <li>Inhalte zu löschen oder anzupassen</li>
            </ul>
          </div>

          {/* §4 */}
          <div>
            <h3 className="font-bold text-white mb-2">§4 Datenschutz</h3>
            <p>Die Verarbeitung personenbezogener Daten erfolgt gemäß der <Link to="/datenschutz" className="text-primary hover:underline">Datenschutzerklärung von BUA</Link>.</p>
          </div>

          {/* §5 */}
          <div>
            <h3 className="font-bold text-white mb-2">§5 Verhalten im Chat & auf dem Server</h3>
            <p>Folgendes Verhalten ist untersagt:</p>
            <ul className="list-disc ml-6 space-y-1">
              <li>Hasserfülltes Verhalten oder Diskriminierung</li>
              <li>Beleidigungen und gezieltes Herabwürdigen</li>
              <li>Spam oder sinnloses Pingen</li>
              <li>Verbreitung von personenbezogenen Daten</li>
              <li>Phishing-Links oder schädliche Inhalte</li>
              <li>NSFW-Inhalte (inkl. Links)</li>
              <li>Stalking oder Doxxing</li>
              <li>Unerlaubte Werbung oder Discord-Einladungen</li>
            </ul>

            <p className="mt-2">Diskussionen sind erlaubt, können jedoch bei Eskalation beendet werden.</p>
          </div>

          {/* §6 */}
          <div>
            <h3 className="font-bold text-white mb-2">§6 Voice-Chat</h3>
            <ul className="list-disc ml-6 space-y-1">
              <li>Die Regeln aus §5 gelten entsprechend</li>
              <li>Aufnahmen sind nur mit ausdrücklicher Zustimmung erlaubt</li>
              <li>Streaming von Voice ist nur mit Zustimmung aller Beteiligten erlaubt</li>
              <li>Die Moderation behält sich vor, Voice-Chats zur Kontrolle zu betreten</li>
            </ul>
          </div>

          {/* §7 */}
          <div>
            <h3 className="font-bold text-white mb-2">§7 Bot-Nutzung</h3>
            <ul className="list-disc ml-6 space-y-1">
              <li>Bots dürfen nur in den vorgesehenen Kanälen verwendet werden</li>
              <li>Es sind nur freigegebene Bots erlaubt</li>
            </ul>

            <p className="mt-2">Untersagt ist:</p>
            <ul className="list-disc ml-6 space-y-1">
              <li>Missbräuchliche Nutzung</li>
              <li>Ausnutzen von Bugs oder Fehlfunktionen</li>
            </ul>
          </div>

          {/* §8 */}
          <div>
            <h3 className="font-bold text-white mb-2">§8 Turnierbezogenes Verhalten</h3>
            <p>Untersagt ist:</p>
            <ul className="list-disc ml-6 space-y-1">
              <li>Toxisches Verhalten im Spiel oder im Chat</li>
              <li>Unbegründete Vorwürfe von Parteilichkeit oder Manipulation gegenüber BUA-Hosts</li>
              <li>Bewusstes Nichtmelden von erkennbaren Bugs, die zum eigenen Vorteil führen</li>
              <li>Absichtliches Sabotieren von Matches</li>
              <li>Anmeldung ohne Teilnahme</li>
              <li>Manipulation von Screenshots oder Statistiken</li>
              <li>Nutzung von Zweitaccounts</li>
              <li>Umgehung von Sperren</li>
            </ul>
          </div>

          {/* §9 */}
          <div>
            <h3 className="font-bold text-white mb-2">§9 Eigenverantwortung</h3>
            <p>Teilnehmer verpflichten sich:</p>
            <ul className="list-disc ml-6 space-y-1">
              <li>Regelverstöße zu melden</li>
              <li>Bots verantwortungsvoll zu nutzen</li>
              <li>korrekte Daten anzugeben</li>
              <li>Fehler unverzüglich zu melden</li>
            </ul>
          </div>

          {/* §10 */}
          <div>
            <h3 className="font-bold text-white mb-2">§10 Externe Plattformen und Dienste</h3>
            <p>Im Rahmen von Brawl Unity Arena (BUA) werden Dienste und Inhalte folgender Drittanbieter genutzt:</p>
            <ul className="list-disc ml-6 space-y-1">
              <li>Discord</li>
              <li>Supercell (Brawl Stars)</li>
              <li>Twitch</li>
            </ul>

            <p className="mt-2">Für die Nutzung dieser Dienste gelten zusätzlich die jeweiligen Nutzungsbedingungen und Richtlinien der Anbieter.</p>
            <p>Mit der Teilnahme am Turnier und der Nutzung der Plattform erklärst du dich damit einverstanden, diese ebenfalls einzuhalten.</p>
            <p>Verstöße gegen die Richtlinien dieser Anbieter können auch innerhalb von BUA zu Sanktionen führen.</p>
          </div>

          {/* §11 */}
          <div>
            <h3 className="font-bold text-white mb-2">§11 Moderation & Sanktionen</h3>
            <p>Verstöße werden je nach Schwere sanktioniert:</p>

            <p className="mt-2">Turnierbezogene Verstöße:</p>
            <p>→ Ausschluss vom kommenden Spieltag</p>

            <p className="mt-2">Verstöße gegen diese Nutzungsbedingungen:</p>
            <p>→ mögliche Maßnahmen:</p>

            <ul className="list-disc ml-6 space-y-1">
              <li>Verwarnung</li>
              <li>Servermute</li>
              <li>temporäre Sperre</li>
              <li>Ausschluss vom Turnier</li>
              <li>permanenter Bann</li>
            </ul>

            <p>Die Schwere der Maßnahme erfolgt durch die BUA-Hosts.</p>
          </div>

          {/* §12 */}
          <div>
            <h3 className="font-bold text-white mb-2">§12 Entscheidungen der Hosts</h3>
            <ul className="list-disc ml-6 space-y-1">
              <li>Entscheidungen werden nicht von einzelnen Hosts getroffen, sondern im Team abgestimmt</li>
              <li>In strittigen Fällen erfolgt die Entscheidung durch Mehrheitsbeschluss der BUA-Hosts</li>
              <li>Jeder Host hat das Recht, Einwände (Veto) einzubringen, wodurch eine erneute Prüfung erfolgt</li>
              <li>Nach Abschluss der internen Abstimmung gilt die Entscheidung als endgültig</li>
              <li>Öffentliche Diskussionen über getroffene Entscheidungen sind nicht zulässig</li>
            </ul>
          </div>

          {/* §13 */}
          <div>
            <h3 className="font-bold text-white mb-2">§13 Entscheidungen & Rechtsweg</h3>
            <ul className="list-disc ml-6 space-y-1">
              <li>Entscheidungen der BUA-Hosts erfolgen auf Grundlage des Regelwerks und der vorliegenden Nachweise</li>
              <li>Diese Entscheidungen sind endgültig</li>
              <li>Der Rechtsweg ist ausgeschlossen, soweit gesetzlich zulässig</li>
            </ul>
          </div>

          {/* §14 */}
          <div>
            <h3 className="font-bold text-white mb-2">§14 Anwendbares Recht</h3>
            <ul className="list-disc ml-6 space-y-1">
              <li>Für alle Rechtsbeziehungen im Zusammenhang mit Brawl Unity Arena (BUA) gilt das Recht der Bundesrepublik Deutschland</li>
              <li>Sofern gesetzlich zulässig, ist der Gerichtsstand der Sitz der Veranstalter in Deutschland</li>
            </ul>
          </div>

          {/* §15 */}
          <div>
            <h3 className="font-bold text-white mb-2">§15 Internationale Teilnehmer</h3>
            <ul className="list-disc ml-6 space-y-1">
              <li>Teilnehmer aus anderen Ländern (z. B. Österreich oder der Schweiz) erkennen mit der Teilnahme diese Regelung an</li>
              <li>Abweichende nationale Regelungen finden keine Anwendung, soweit gesetzlich zulässig</li>
            </ul>
          </div>

          {/* §16 */}
          <div>
            <h3 className="font-bold text-white mb-2">§16 Haftungsausschluss</h3>
            <p>Die Veranstalter übernehmen keine Haftung für:</p>
            <ul className="list-disc ml-6 space-y-1">
              <li>technische Probleme oder Serverausfälle</li>
              <li>Datenverluste</li>
              <li>Störungen im Spielbetrieb</li>
            </ul>
          </div>

          {/* §17 */}
          <div>
            <h3 className="font-bold text-white mb-2">§17 Änderungen</h3>
            <p>Die Veranstalter behalten sich vor, diese Nutzungsbedingungen jederzeit zu ändern.</p>
          </div>

          {/* §18 */}
          <div>
            <h3 className="font-bold text-white mb-2">§18 Schlussbestimmungen</h3>
            <p>Sollten einzelne Bestimmungen unwirksam sein, bleiben die übrigen unberührt.</p>
            <p>Den Regeln ist jederzeit Folge zu leisten.</p>
            <p>Die BUA-Hosts haben das Hausrecht.</p>
          </div>

          <p className="text-sm opacity-40 pt-4">Stand: Dezember 2026</p>

        </div>
      </main>

    </div>
  );
}