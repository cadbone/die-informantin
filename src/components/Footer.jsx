import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="py-10 text-center" style={{ background: "#1d3557" }}>
      <div className="max-w-6xl mx-auto px-6">
        <p
          className="mb-3"
          style={{
            fontFamily: "'Playfair Display', serif",
            color: "#f1faee",
            fontSize: "1rem",
            letterSpacing: "0.2em",
          }}
        >
          DIE INFORMANTIN
        </p>
        <div className="flex items-center justify-center gap-4 mb-4">
          <Link
            to="/impressum"
            className="text-xs transition-colors duration-300"
            style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(241,250,238,0.5)" }}
            onMouseEnter={(e) => (e.target.style.color = "#e63946")}
            onMouseLeave={(e) => (e.target.style.color = "rgba(241,250,238,0.5)")}
          >
            Impressum
          </Link>
          <span style={{ color: "rgba(241,250,238,0.2)" }}>|</span>
          <Link
            to="/datenschutz"
            className="text-xs transition-colors duration-300"
            style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(241,250,238,0.5)" }}
            onMouseEnter={(e) => (e.target.style.color = "#e63946")}
            onMouseLeave={(e) => (e.target.style.color = "rgba(241,250,238,0.5)")}
          >
            Datenschutz
          </Link>
        </div>
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            color: "rgba(241,250,238,0.3)",
            fontSize: "0.75rem",
          }}
        >
          ©2020 Die Informantin.
        </p>
      </div>
    </footer>
  );
}
