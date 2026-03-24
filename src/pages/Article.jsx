import { useParams, Link } from "react-router-dom";
import { PortableText } from "@portabletext/react";
import { useArticle } from "../hooks/useArticles";
import { urlFor } from "../lib/sanity";

function formatDate(dateStr) {
  if (!dateStr) return "";
  return new Intl.DateTimeFormat("de-DE", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(dateStr));
}

const portableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p
        style={{
          fontFamily: "'DM Sans', sans-serif",
          color: "#457b9d",
          fontSize: "1.05rem",
          lineHeight: 1.9,
          marginBottom: "1.5rem",
        }}
      >
        {children}
      </p>
    ),
    h2: ({ children }) => (
      <h2
        style={{
          fontFamily: "'Playfair Display', serif",
          color: "#1d3557",
          fontSize: "1.7rem",
          fontWeight: 700,
          marginTop: "2.5rem",
          marginBottom: "1rem",
        }}
      >
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3
        style={{
          fontFamily: "'Playfair Display', serif",
          color: "#1d3557",
          fontSize: "1.3rem",
          fontWeight: 700,
          marginTop: "2rem",
          marginBottom: "0.75rem",
        }}
      >
        {children}
      </h3>
    ),
    blockquote: ({ children }) => (
      <blockquote
        style={{
          fontFamily: "'Playfair Display', serif",
          color: "#1d3557",
          fontSize: "1.2rem",
          fontStyle: "italic",
          borderLeft: "4px solid #e63946",
          paddingLeft: "1.5rem",
          marginTop: "2rem",
          marginBottom: "2rem",
        }}
      >
        {children}
      </blockquote>
    ),
  },
  types: {
    image: ({ value }) => {
      const src = urlFor(value).width(900).fit("max").url();
      return (
        <figure style={{ margin: "2rem 0" }}>
          <img
            src={src}
            alt={value.caption || ""}
            className="w-full rounded-2xl shadow-md object-cover"
          />
          {value.caption && (
            <figcaption
              style={{
                fontFamily: "'DM Sans', sans-serif",
                color: "#457b9d",
                fontSize: "0.85rem",
                textAlign: "center",
                marginTop: "0.5rem",
              }}
            >
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },
  },
};

function BackLink() {
  return (
    <Link
      to="/news"
      className="inline-flex items-center gap-2 text-sm uppercase tracking-widest transition-opacity hover:opacity-70"
      style={{ color: "#e63946", fontFamily: "'DM Sans', sans-serif", letterSpacing: "0.2em" }}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 12H5M12 5l-7 7 7 7" />
      </svg>
      Alle News
    </Link>
  );
}

export default function Article() {
  const { slug } = useParams();
  const { article, loading, error } = useArticle(slug);

  if (loading) {
    return (
      <section className="pt-36 pb-24 min-h-screen flex items-center justify-center" style={{ background: "#f1faee" }}>
        <p style={{ fontFamily: "'DM Sans', sans-serif", color: "#457b9d" }}>Wird geladen…</p>
      </section>
    );
  }

  if (error || !article) {
    return (
      <section className="pt-36 pb-24 min-h-screen flex flex-col items-center justify-center" style={{ background: "#f1faee" }}>
        <h1 style={{ fontFamily: "'Playfair Display', serif", color: "#1d3557", fontSize: "2rem" }}>
          Artikel nicht gefunden
        </h1>
        <div className="mt-6"><BackLink /></div>
      </section>
    );
  }

  const color = article.color || "#e63946";
  const coverUrl = article.coverImage
    ? urlFor(article.coverImage).width(1600).height(900).fit("crop").url()
    : null;

  return (
    <article style={{ background: "#f1faee" }}>
      {/* Hero */}
      <div className="relative w-full overflow-hidden" style={{ height: "60vh", minHeight: "380px" }}>
        {coverUrl ? (
          <img src={coverUrl} alt={article.title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full" style={{ background: `${color}33` }} />
        )}
        <div
          className="absolute inset-0"
          style={{ background: `linear-gradient(180deg, rgba(29,53,87,0.3) 0%, ${color}cc 100%)` }}
        />
        <div className="absolute inset-0 flex flex-col justify-end pb-12 px-6">
          <div className="max-w-3xl mx-auto w-full">
            <div className="mb-6"><BackLink /></div>
            <h1
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(1.8rem, 5vw, 3.2rem)",
                color: "#f1faee",
                lineHeight: 1.15,
                fontWeight: 700,
                textShadow: "0 2px 20px rgba(0,0,0,0.3)",
              }}
            >
              {article.title}
            </h1>
            <div className="flex items-center gap-4 mt-4">
              <span style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(241,250,238,0.8)", fontSize: "0.85rem" }}>
                {formatDate(article.date)}
              </span>
              {article.readTime && (
                <>
                  <span style={{ color: "rgba(241,250,238,0.4)" }}>·</span>
                  <span style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(241,250,238,0.8)", fontSize: "0.85rem" }}>
                    {article.readTime}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-6 py-16">
        {/* Excerpt */}
        {article.excerpt && (
          <p
            className="mb-10"
            style={{
              fontFamily: "'Playfair Display', serif",
              color: "#1d3557",
              fontSize: "1.3rem",
              lineHeight: 1.7,
              fontStyle: "italic",
              borderLeft: `4px solid ${color}`,
              paddingLeft: "1.5rem",
            }}
          >
            {article.excerpt}
          </p>
        )}

        {/* Body (Portable Text) */}
        {article.body && (
          <PortableText value={article.body} components={portableTextComponents} />
        )}

        {/* Image Gallery */}
        {article.images && article.images.length > 0 && (
          <div className="mt-14">
            <div className="inline-block mb-6 w-12 h-0.5" style={{ background: color }} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {article.images.map((img, i) => (
                <img
                  key={i}
                  src={urlFor(img).width(800).height(480).fit("crop").url()}
                  alt={`${article.title} – Bild ${i + 1}`}
                  className="w-full rounded-2xl object-cover shadow-md"
                  style={{ height: "240px" }}
                />
              ))}
            </div>
          </div>
        )}

        {/* Back */}
        <div className="mt-16 pt-10 border-t border-gray-200">
          <BackLink />
        </div>
      </div>
    </article>
  );
}
