import { Link } from "react-router-dom";

const SOCIAL = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/dieinformantin?igshid=ws6rwt70n7kt",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "X",
    href: "https://x.com/DInformantin",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.259 5.631 5.905-5.631zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="py-10 text-center" style={{ background: "#1d3557" }}>
      <div className="max-w-6xl mx-auto px-6">
        <p
          className="mb-4"
          style={{
            fontFamily: "'Playfair Display', serif",
            color: "#f1faee",
            fontSize: "1rem",
            letterSpacing: "0.2em",
          }}
        >
          DIE INFORMANTIN
        </p>

        {/* Social Icons */}
        <div className="flex items-center justify-center gap-3 mb-5">
          {SOCIAL.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="flex items-center justify-center w-9 h-9 rounded-full transition-all duration-300"
              style={{ background: "rgba(255,255,255,0.08)", color: "rgba(241,250,238,0.7)" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#e63946";
                e.currentTarget.style.color = "#fff";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,0.08)";
                e.currentTarget.style.color = "rgba(241,250,238,0.7)";
              }}
            >
              {s.icon}
            </a>
          ))}
        </div>

        {/* Legal links */}
        <div className="flex items-center justify-center gap-4 mb-4">
          {[
            { label: "Impressum", to: "/impressum" },
            { label: "Datenschutz", to: "/datenschutz" },
          ].map((item, i, arr) => (
            <span key={item.to} className="flex items-center gap-4">
              <Link
                to={item.to}
                className="text-xs transition-colors duration-300"
                style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(241,250,238,0.5)" }}
                onMouseEnter={(e) => (e.target.style.color = "#e63946")}
                onMouseLeave={(e) => (e.target.style.color = "rgba(241,250,238,0.5)")}
              >
                {item.label}
              </Link>
              {i < arr.length - 1 && (
                <span style={{ color: "rgba(241,250,238,0.2)" }}>|</span>
              )}
            </span>
          ))}
        </div>

        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            color: "rgba(241,250,238,0.3)",
            fontSize: "0.75rem",
          }}
        >
          ©{new Date().getFullYear()} Die Informantin.
        </p>
      </div>
    </footer>
  );
}
