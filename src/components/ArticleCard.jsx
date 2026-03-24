import { useRef, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { urlFor } from "../lib/sanity";

function formatDate(dateStr) {
  if (!dateStr) return "";
  return new Intl.DateTimeFormat("de-DE", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(dateStr));
}

export default function ArticleCard({ article, index }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const imageUrl = article.coverImage
    ? urlFor(article.coverImage).width(600).height(560).fit("crop").url()
    : null;

  const color = article.color || "#e63946";

  return (
    <Link
      to={`/artikel/${article.slug}`}
      ref={ref}
      className="group cursor-pointer block"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(50px)",
        transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.15}s`,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className="relative overflow-hidden rounded-2xl shadow-lg"
        style={{
          transform: hovered ? "translateY(-6px)" : "translateY(0)",
          boxShadow: hovered
            ? "0 20px 60px rgba(29,53,87,0.2)"
            : "0 4px 20px rgba(29,53,87,0.08)",
          transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        <div className="relative overflow-hidden" style={{ height: "280px" }}>
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={article.title}
              className="w-full h-full object-cover"
              style={{
                transform: hovered ? "scale(1.08)" : "scale(1)",
                transition: "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            />
          ) : (
            <div className="w-full h-full" style={{ background: `${color}33` }} />
          )}
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(180deg, transparent 40%, ${color}dd 100%)`,
            }}
          />
          <div className="absolute bottom-4 left-5 right-5">
            <h3
              style={{
                fontFamily: "'Playfair Display', serif",
                color: "#fff",
                fontSize: "1.35rem",
                lineHeight: 1.3,
                fontWeight: 700,
                textShadow: "0 2px 10px rgba(0,0,0,0.3)",
              }}
            >
              {article.title}
            </h3>
          </div>
        </div>
        <div
          className="px-5 py-4 flex items-center justify-between"
          style={{ background: "#fff" }}
        >
          <span
            style={{
              fontFamily: "'DM Sans', sans-serif",
              color: "#457b9d",
              fontSize: "0.8rem",
              letterSpacing: "0.05em",
            }}
          >
            {formatDate(article.date)}
          </span>
          <span
            className="px-3 py-1 rounded-full text-xs"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              background: `${color}15`,
              color: color,
              letterSpacing: "0.05em",
            }}
          >
            {article.readTime}
          </span>
        </div>
      </div>
    </Link>
  );
}
