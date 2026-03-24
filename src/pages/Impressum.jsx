export default function Impressum() {
  return (
    <section className="pt-36 pb-24 min-h-screen" style={{ background: "#f1faee" }}>
      <div className="max-w-3xl mx-auto px-6">
        <div className="inline-block mb-4 w-12 h-0.5" style={{ background: "#e63946" }} />
        <h1
          className="mb-10"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2rem, 4vw, 3rem)",
            color: "#1d3557",
            fontWeight: 700,
          }}
        >
          Impressum
        </h1>
        <div
          style={{
            fontFamily: "'DM Sans', sans-serif",
            color: "#457b9d",
            fontSize: "1.05rem",
            lineHeight: 1.85,
          }}
        >
          <h2
            className="mb-2"
            style={{ color: "#1d3557", fontFamily: "'Playfair Display', serif", fontSize: "1.3rem" }}
          >
            Verantwortlicher für den Internetauftritt
          </h2>
          <p className="mb-6">
            Maximilian Knost<br />
            Gerlinger Straße 54<br />
            12349 Berlin
          </p>
          <h2
            className="mb-2"
            style={{ color: "#1d3557", fontFamily: "'Playfair Display', serif", fontSize: "1.3rem" }}
          >
            Kontakt
          </h2>
          <p className="mb-2">
            E-Mail:{" "}
            <a href="mailto:maxknosz@gmail.com" style={{ color: "#e63946" }}>
              maxknosz@gmail.com
            </a>
          </p>
          <p>
            Website:{" "}
            <a href="https://www.dieinformantin.de" style={{ color: "#e63946" }}>
              www.dieinformantin.de
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
