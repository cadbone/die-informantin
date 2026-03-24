import { useRef, useState, useEffect } from "react";
import ArticleCard from "../components/ArticleCard";
import { useArticles } from "../hooks/useArticles";

function HeroSection() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);
  }, []);

  return (
    <section
      id="start"
      className="relative w-full overflow-hidden flex items-center justify-center"
      style={{ minHeight: "100vh" }}
    >
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, #1d3557 0%, #457b9d 40%, #a8dadc 70%, #f1faee 100%)",
        }}
      />
      {/* Noise overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
          backgroundSize: "128px 128px",
        }}
      />
      {/* Decorative blobs */}
      <div
        className="absolute top-20 right-10 w-72 h-72 rounded-full opacity-10"
        style={{ background: "#e63946", filter: "blur(80px)" }}
      />
      <div
        className="absolute bottom-20 left-10 w-96 h-96 rounded-full opacity-10"
        style={{ background: "#f1faee", filter: "blur(100px)" }}
      />
      {/* Geometric accents */}
      <div className="absolute top-32 left-16 w-px opacity-20" style={{ height: "200px", background: "#fff" }} />
      <div className="absolute bottom-32 right-16 w-px opacity-20" style={{ height: "150px", background: "#fff" }} />

      <div
        className="relative z-10 text-center px-6 max-w-4xl mx-auto"
        style={{
          opacity: loaded ? 1 : 0,
          transform: loaded ? "translateY(0)" : "translateY(40px)",
          transition: "all 1.2s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        <div
          className="inline-block mb-6 px-5 py-2 rounded-full text-xs tracking-widest uppercase"
          style={{
            fontFamily: "'DM Sans', sans-serif",
            background: "rgba(255,255,255,0.12)",
            color: "#f1faee",
            letterSpacing: "0.3em",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255,255,255,0.15)",
          }}
        >
          Investigativer Journalismus
        </div>
        <h1
          className="mb-6"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2.5rem, 7vw, 5.5rem)",
            color: "#f1faee",
            lineHeight: 1.05,
            fontWeight: 700,
          }}
        >
          Die renommierte
          <br />
          <span style={{ color: "#e63946", fontStyle: "italic" }}>Satirikerin</span>
        </h1>
        <p
          className="max-w-xl mx-auto mb-10"
          style={{
            fontFamily: "'DM Sans', sans-serif",
            color: "rgba(241,250,238,0.7)",
            fontSize: "1.1rem",
            lineHeight: 1.7,
          }}
        >
          Unglaubliche News, die nicht im Fokus der Presse stehen.
          <br />
          Humorvoll. Todernst. Brillant.
        </p>
        <a
          href="#news"
          className="inline-block px-8 py-3.5 text-sm tracking-widest uppercase rounded-full transition-all duration-300"
          style={{
            fontFamily: "'DM Sans', sans-serif",
            background: "#e63946",
            color: "#f1faee",
            letterSpacing: "0.2em",
            boxShadow: "0 4px 30px rgba(230,57,70,0.3)",
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = "translateY(-2px)";
            e.target.style.boxShadow = "0 8px 40px rgba(230,57,70,0.45)";
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = "translateY(0)";
            e.target.style.boxShadow = "0 4px 30px rgba(230,57,70,0.3)";
          }}
        >
          Zu den News
        </a>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        style={{ animation: "float 2s ease-in-out infinite" }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f1faee" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.5">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </div>
    </section>
  );
}

function AboutSection() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="relative py-24 md:py-32 overflow-hidden"
      style={{ background: "#f1faee" }}
    >
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, #1d3557 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div
            className="relative"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(-60px)",
              transition: "all 1s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            <div
              className="absolute -top-4 -left-4 w-full h-full rounded-2xl"
              style={{ background: "#e63946", opacity: 0.15 }}
            />
            <img
              src="https://images.unsplash.com/photo-1504711434969-e33886168d6c?w=600&h=450&fit=crop"
              alt="Journalistin bei der Arbeit"
              className="relative rounded-2xl w-full object-cover shadow-2xl"
              style={{ height: "420px" }}
            />
            <div
              className="absolute -bottom-6 -right-6 px-6 py-4 rounded-xl shadow-lg"
              style={{
                background: "#1d3557",
                fontFamily: "'Playfair Display', serif",
                color: "#f1faee",
                fontSize: "0.85rem",
                fontStyle: "italic",
              }}
            >
              Est. 2020
            </div>
          </div>

          {/* Text */}
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(60px)",
              transition: "all 1s cubic-bezier(0.16, 1, 0.3, 1) 0.2s",
            }}
          >
            <div className="inline-block mb-4 w-12 h-0.5" style={{ background: "#e63946" }} />
            <h2
              className="mb-6"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(2rem, 4vw, 3rem)",
                color: "#1d3557",
                lineHeight: 1.15,
                fontWeight: 700,
              }}
            >
              Über Mich
            </h2>
            <p
              className="mb-5"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                color: "#457b9d",
                fontSize: "1.05rem",
                lineHeight: 1.85,
              }}
            >
              Die Informantin ist seit kurzem eine herausragende Journalistin,
              die unglaubliche News veröffentlicht, die nicht im Fokus der
              Presse stehen. Einige davon sind humorvoll, andere (wortwörtlich)
              todernst.
            </p>
            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                color: "#457b9d",
                fontSize: "1.05rem",
                lineHeight: 1.85,
              }}
            >
              Sie ist bekannt für glänzend investigativen Journalismus und
              veröffentlicht regelmäßig brillante Leaks aus Wirtschaft, Politik,
              Gesellschaft und joa, diverses halt...
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function NewsSection() {
  const { articles, loading } = useArticles();

  return (
    <section id="news" className="relative py-24 md:py-32" style={{ background: "#fff" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 w-12 h-0.5 mx-auto" style={{ background: "#e63946" }} />
          <h2
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              color: "#1d3557",
              fontWeight: 700,
            }}
          >
            Aktuelle <span style={{ color: "#e63946", fontStyle: "italic" }}>News</span>
          </h2>
        </div>
        {loading && (
          <p className="text-center" style={{ fontFamily: "'DM Sans', sans-serif", color: "#457b9d" }}>
            Artikel werden geladen…
          </p>
        )}
        <div className="grid md:grid-cols-3 gap-8">
          {articles.map((article, i) => (
            <ArticleCard key={article._id} article={article} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function QuoteSection() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="relative py-28 md:py-36 overflow-hidden"
      style={{ background: "linear-gradient(135deg, #1d3557 0%, #264b73 100%)" }}
    >
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, #fff 1px, transparent 0)",
          backgroundSize: "50px 50px",
        }}
      />
      <div
        className="absolute top-10 left-10 opacity-5 select-none pointer-events-none"
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "20rem",
          color: "#fff",
          lineHeight: 1,
        }}
      >
        „
      </div>
      <div
        className="relative z-10 max-w-4xl mx-auto px-6 text-center"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(40px)",
          transition: "all 1s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        <blockquote
          className="mb-8"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(1.4rem, 3.5vw, 2.4rem)",
            color: "#f1faee",
            lineHeight: 1.5,
            fontStyle: "italic",
            fontWeight: 400,
          }}
        >
          „Wahrheit ist die unabdingbare Voraussetzung für eine bessere Zukunft."
        </blockquote>
        <div className="inline-block w-16 h-0.5 mb-5" style={{ background: "#e63946" }} />
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            color: "rgba(241,250,238,0.6)",
            letterSpacing: "0.2em",
            fontSize: "0.85rem",
            textTransform: "uppercase",
          }}
        >
          Die Informantin
        </p>
      </div>
    </section>
  );
}

function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="kontakt" className="relative py-24 md:py-32" style={{ background: "#f1faee" }}>
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, #1d3557 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Left: Info */}
          <div>
            <div className="inline-block mb-4 w-12 h-0.5" style={{ background: "#e63946" }} />
            <h2
              className="mb-6"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(2rem, 4vw, 3rem)",
                color: "#1d3557",
                fontWeight: 700,
              }}
            >
              Kontakt
            </h2>
            <p
              className="mb-8"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                color: "#457b9d",
                fontSize: "1.05rem",
                lineHeight: 1.85,
              }}
            >
              Du hast einen heißen Tipp oder möchtest einfach Hallo sagen?
              Schreib mir eine Nachricht!
            </p>
            <a
              href="mailto:kontakt@dieinformantin.com"
              className="inline-flex items-center gap-2 mb-8"
              style={{ fontFamily: "'DM Sans', sans-serif", color: "#e63946", fontSize: "1rem" }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="M22 7l-10 7L2 7" />
              </svg>
              kontakt@dieinformantin.com
            </a>
            <div className="flex gap-4">
              {[
                {
                  label: "Instagram",
                  href: "https://instagram.com/dieinformantin",
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" />
                      <circle cx="12" cy="12" r="5" />
                      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                    </svg>
                  ),
                },
                {
                  label: "Twitter",
                  href: "https://twitter.com/DInformantin",
                  icon: (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                    </svg>
                  ),
                },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-11 h-11 rounded-full transition-all duration-300"
                  style={{ background: "#1d3557", color: "#f1faee" }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#e63946";
                    e.currentTarget.style.transform = "translateY(-3px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "#1d3557";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                  aria-label={s.label}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div>
            {submitted ? (
              <div
                className="flex flex-col items-center justify-center h-full text-center rounded-2xl p-12"
                style={{ background: "#fff", boxShadow: "0 4px 30px rgba(29,53,87,0.06)" }}
              >
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-5"
                  style={{ background: "#2a9d8f20", color: "#2a9d8f" }}
                >
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </div>
                <h3
                  style={{
                    fontFamily: "'Playfair Display', serif",
                    color: "#1d3557",
                    fontSize: "1.5rem",
                    marginBottom: "0.5rem",
                  }}
                >
                  Danke für's Absenden!
                </h3>
                <p style={{ fontFamily: "'DM Sans', sans-serif", color: "#457b9d", fontSize: "0.95rem" }}>
                  Wir melden uns bald bei dir.
                </p>
              </div>
            ) : (
              <div
                className="rounded-2xl p-8 md:p-10"
                style={{ background: "#fff", boxShadow: "0 4px 30px rgba(29,53,87,0.06)" }}
              >
                {["name", "email", "message"].map((field) => (
                  <div key={field} className="mb-5">
                    <label
                      className="block mb-2 text-xs tracking-wider uppercase"
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        color: "#1d3557",
                        letterSpacing: "0.15em",
                      }}
                    >
                      {field === "name" ? "Name" : field === "email" ? "E-Mail" : "Nachricht"}
                    </label>
                    {field === "message" ? (
                      <textarea
                        rows={4}
                        value={formData[field]}
                        onChange={(e) => setFormData({ ...formData, [field]: e.target.value })}
                        className="w-full rounded-xl border px-4 py-3 text-sm outline-none transition-all duration-300"
                        style={{ fontFamily: "'DM Sans', sans-serif", borderColor: "#a8dadc", color: "#1d3557", resize: "vertical" }}
                        onFocus={(e) => (e.target.style.borderColor = "#e63946")}
                        onBlur={(e) => (e.target.style.borderColor = "#a8dadc")}
                      />
                    ) : (
                      <input
                        type={field === "email" ? "email" : "text"}
                        value={formData[field]}
                        onChange={(e) => setFormData({ ...formData, [field]: e.target.value })}
                        className="w-full rounded-xl border px-4 py-3 text-sm outline-none transition-all duration-300"
                        style={{ fontFamily: "'DM Sans', sans-serif", borderColor: "#a8dadc", color: "#1d3557" }}
                        onFocus={(e) => (e.target.style.borderColor = "#e63946")}
                        onBlur={(e) => (e.target.style.borderColor = "#a8dadc")}
                      />
                    )}
                  </div>
                ))}
                <button
                  onClick={handleSubmit}
                  className="w-full py-3.5 rounded-xl text-sm tracking-widest uppercase transition-all duration-300"
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    background: "#e63946",
                    color: "#f1faee",
                    letterSpacing: "0.2em",
                    border: "none",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = "#c1121f";
                    e.target.style.transform = "translateY(-2px)";
                    e.target.style.boxShadow = "0 8px 30px rgba(230,57,70,0.3)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = "#e63946";
                    e.target.style.transform = "translateY(0)";
                    e.target.style.boxShadow = "none";
                  }}
                >
                  Absenden
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <NewsSection />
      <QuoteSection />
      <ContactSection />
    </>
  );
}
