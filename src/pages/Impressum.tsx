import React from "react";

const team = [
  { name: "Nonoball_myd", role: "Organisation & Ablauf" },
  { name: "Fruchtmixer", role: "Admin & Content" },
  { name: "Scharky", role: "Backend & Engineering" },
];

export default function Impressum() {
  return (
    <main className="legal-page legal-main">
      <h2 className="legal-title">IMPRESSUM</h2>
      <div className="legal-content">
        <section>
          <h3>Kontakt</h3>
          <p>E-Mail: <a href="mailto:contact@bua3.de">contact@bua3.de</a></p>
          <p>Administrator: Lennart Wißkirchen</p>
        </section>

        <section>
          <h3>Team</h3>
          <ul>
            {team.map((person) => (
              <li key={person.name}><strong>{person.name}</strong> – {person.role}</li>
            ))}
          </ul>
        </section>
        <section>
          <h3>Fenris ist nicht verantwortlich für die Inhalte von BUA 3</h3>
        </section>
      </div>
    </main>
  );
}
