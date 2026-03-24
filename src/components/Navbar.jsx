import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar({ scrolled }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: "Start", to: "/" },
    { label: "News", to: "/news" },
    { label: "Kontakt", to: "/#kontakt" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-white shadow-md py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <Link
          to="/"
          className="font-bold tracking-widest uppercase text-lg"
          style={{
            fontFamily: "'Playfair Display', serif",
            color: scrolled ? "#1d3557" : "#fff",
            letterSpacing: "0.25em",
            fontSize: "1.1rem",
          }}
        >
          DIE INFORMANTIN
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className="text-sm tracking-wider uppercase transition-colors duration-300 hover:opacity-70"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                color: scrolled ? "#1d3557" : "#fff",
                letterSpacing: "0.15em",
              }}
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Mobile burger */}
        <button
          className="md:hidden p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <div className="space-y-1.5">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-6 h-0.5 transition-all duration-300"
                style={{
                  backgroundColor: scrolled ? "#1d3557" : "#fff",
                  transform: menuOpen
                    ? i === 0
                      ? "rotate(45deg) translateY(8px)"
                      : i === 2
                      ? "rotate(-45deg) translateY(-8px)"
                      : "none"
                    : "none",
                  opacity: menuOpen && i === 1 ? 0 : 1,
                }}
              />
            ))}
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-lg border-t">
          {navLinks.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className="block px-6 py-4 text-sm tracking-wider uppercase border-b border-gray-100"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                color: "#1d3557",
                letterSpacing: "0.15em",
              }}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
