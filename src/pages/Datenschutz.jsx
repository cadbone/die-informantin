function Section({ title, children }) {
  return (
    <div className="mb-10">
      <h2
        className="mb-3"
        style={{ color: "#1d3557", fontFamily: "'Playfair Display', serif", fontSize: "1.3rem", fontWeight: 700 }}
      >
        {title}
      </h2>
      <div style={{ fontFamily: "'DM Sans', sans-serif", color: "#457b9d", fontSize: "1.05rem", lineHeight: 1.85 }}>
        {children}
      </div>
    </div>
  );
}

export default function Datenschutz() {
  return (
    <section className="pt-36 pb-24 min-h-screen" style={{ background: "#f1faee" }}>
      <div className="max-w-3xl mx-auto px-6">
        <div className="inline-block mb-4 w-12 h-0.5" style={{ background: "#e63946" }} />
        <h1
          className="mb-2"
          style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3rem)", color: "#1d3557", fontWeight: 700 }}
        >
          Datenschutzerklärung
        </h1>
        <p className="mb-12" style={{ fontFamily: "'DM Sans', sans-serif", color: "#457b9d", fontSize: "0.9rem" }}>
          Stand: März 2025
        </p>

        <Section title="1. Verantwortlicher">
          <p>
            Verantwortlicher im Sinne der Datenschutz-Grundverordnung (DSGVO) ist:
          </p>
          <p className="mt-3">
            Maximilian Knost<br />
            Gerlinger Straße 54<br />
            12349 Berlin<br />
            E-Mail:{" "}
            <a href="mailto:maxknosz@gmail.com" style={{ color: "#e63946" }}>
              maxknosz@gmail.com
            </a>
          </p>
        </Section>

        <Section title="2. Automatische Datenspeicherung">
          <p>
            Beim Besuch dieser Website speichert unser Webserver automatisch technische Zugriffsdaten in sogenannten Server-Logfiles. Dies umfasst:
          </p>
          <ul className="list-disc list-inside mt-3 space-y-1">
            <li>IP-Adresse des anfragenden Geräts</li>
            <li>Datum und Uhrzeit des Zugriffs</li>
            <li>Aufgerufene URL</li>
            <li>Browsertyp und -version</li>
            <li>Verwendetes Betriebssystem</li>
            <li>Referrer-URL (zuvor besuchte Seite)</li>
          </ul>
          <p className="mt-3">
            Diese Daten werden ausschließlich zur Sicherstellung des technischen Betriebs der Website erhoben und nicht mit anderen Datenquellen zusammengeführt. Eine Zuordnung zu einer bestimmten Person ist uns nicht möglich und nicht beabsichtigt. Die Logfiles werden nach spätestens 14 Tagen automatisch gelöscht.
          </p>
          <p className="mt-3">
            Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse am sicheren Betrieb der Website).
          </p>
        </Section>

        <Section title="3. Kontaktformular">
          <p>
            Wenn Sie uns über das Kontaktformular eine Nachricht senden, erheben wir die von Ihnen eingegebenen Daten (Name, E-Mail-Adresse, Nachrichteninhalt). Diese Daten werden ausschließlich zur Bearbeitung Ihrer Anfrage verwendet und nicht an Dritte weitergegeben.
          </p>
          <p className="mt-3">
            Rechtsgrundlage: Art. 6 Abs. 1 lit. a DSGVO (Einwilligung durch Absenden des Formulars). Sie können Ihre Einwilligung jederzeit durch eine formlose E-Mail an uns widerrufen.
          </p>
        </Section>

        <Section title="4. Cookies">
          <p>
            Diese Website verwendet keine Tracking- oder Marketing-Cookies. Es werden ausschließlich technisch notwendige Cookies eingesetzt, sofern dies für den Betrieb der Website erforderlich ist.
          </p>
          <p className="mt-3">
            Sie können die Speicherung von Cookies in Ihren Browsereinstellungen jederzeit deaktivieren oder bereits gespeicherte Cookies löschen. Hinweise zur Verwaltung von Cookies finden Sie in der Hilfedokumentation Ihres Browsers.
          </p>
        </Section>

        <Section title="5. Google Fonts">
          <p>
            Diese Website bindet Schriftarten des Dienstes Google Fonts ein, bereitgestellt von Google LLC, 1600 Amphitheatre Parkway, Mountain View, CA 94043, USA. Beim Laden einer Seite stellt Ihr Browser eine direkte Verbindung zu den Servern von Google her, dabei wird Ihre IP-Adresse an Google übertragen.
          </p>
          <p className="mt-3">
            Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einer einheitlichen Darstellung der Website). Weitere Informationen:{" "}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" style={{ color: "#e63946" }}>
              policies.google.com/privacy
            </a>
          </p>
        </Section>

        <Section title="6. Keine Analyse- oder Tracking-Dienste">
          <p>
            Wir setzen keinerlei Analyse-, Tracking- oder Werbe-Dienste (z. B. Google Analytics, Meta Pixel) ein. Es werden keine Daten über Ihr Surfverhalten an Dritte übermittelt.
          </p>
        </Section>

        <Section title="7. Externe Links">
          <p>
            Diese Website enthält Links zu Instagram (Meta Platforms Ireland Ltd.) und X/Twitter (X Corp.). Beim Anklicken dieser Links verlassen Sie unsere Website. Für die Datenschutzpraktiken dieser Anbieter sind wir nicht verantwortlich:
          </p>
          <ul className="list-disc list-inside mt-3 space-y-1">
            <li>
              Instagram:{" "}
              <a href="https://privacycenter.instagram.com/policy" target="_blank" rel="noopener noreferrer" style={{ color: "#e63946" }}>
                privacycenter.instagram.com/policy
              </a>
            </li>
            <li>
              X (Twitter):{" "}
              <a href="https://x.com/de/privacy" target="_blank" rel="noopener noreferrer" style={{ color: "#e63946" }}>
                x.com/de/privacy
              </a>
            </li>
          </ul>
        </Section>

        <Section title="9. Ihre Rechte nach der DSGVO">
          <p>Ihnen stehen gegenüber uns folgende Rechte zu:</p>
          <ul className="list-disc list-inside mt-3 space-y-1">
            <li><strong style={{ color: "#1d3557" }}>Auskunft</strong> über die zu Ihrer Person gespeicherten Daten (Art. 15 DSGVO)</li>
            <li><strong style={{ color: "#1d3557" }}>Berichtigung</strong> unrichtiger Daten (Art. 16 DSGVO)</li>
            <li><strong style={{ color: "#1d3557" }}>Löschung</strong> Ihrer Daten (Art. 17 DSGVO)</li>
            <li><strong style={{ color: "#1d3557" }}>Einschränkung</strong> der Verarbeitung (Art. 18 DSGVO)</li>
            <li><strong style={{ color: "#1d3557" }}>Datenübertragbarkeit</strong> (Art. 20 DSGVO)</li>
            <li><strong style={{ color: "#1d3557" }}>Widerspruch</strong> gegen die Verarbeitung (Art. 21 DSGVO)</li>
          </ul>
          <p className="mt-3">
            Zur Ausübung Ihrer Rechte genügt eine formlose E-Mail an{" "}
            <a href="mailto:maxknosz@gmail.com" style={{ color: "#e63946" }}>
              maxknosz@gmail.com
            </a>.
          </p>
          <p className="mt-3">
            Darüber hinaus haben Sie das Recht, sich bei der zuständigen Aufsichtsbehörde zu beschweren. Zuständig ist die Berliner Beauftragte für Datenschutz und Informationsfreiheit:{" "}
            <span style={{ color: "#1d3557" }}>www.datenschutz-berlin.de</span>
          </p>
        </Section>

        <Section title="8. Datensicherheit">
          <p>
            Diese Website wird über eine verschlüsselte HTTPS-Verbindung ausgeliefert. Personenbezogene Daten, die Sie uns übermitteln, werden ausschließlich verschlüsselt übertragen.
          </p>
        </Section>

        <Section title="9. Aktualität dieser Erklärung">
          <p>
            Wir behalten uns vor, diese Datenschutzerklärung bei Bedarf anzupassen, etwa bei technischen Änderungen der Website oder geänderten Rechtslagen. Die jeweils aktuelle Fassung ist jederzeit auf dieser Seite abrufbar.
          </p>
        </Section>
      </div>
    </section>
  );
}
