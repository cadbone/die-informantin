import ArticleCard from "../components/ArticleCard";
import { useArticles } from "../hooks/useArticles";

export default function News() {
  const { articles, loading, error } = useArticles();

  return (
    <section className="relative pt-36 pb-24 md:pb-32" style={{ background: "#fff" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-block mb-4 w-12 h-0.5 mx-auto" style={{ background: "#e63946" }} />
          <h1
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              color: "#1d3557",
              fontWeight: 700,
            }}
          >
            Alle <span style={{ color: "#e63946", fontStyle: "italic" }}>News</span>
          </h1>
          <p
            className="mt-4 max-w-xl mx-auto"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              color: "#457b9d",
              fontSize: "1.05rem",
              lineHeight: 1.7,
            }}
          >
            Unglaubliche News, die nicht im Fokus der Presse stehen.
          </p>
        </div>

        {loading && (
          <p className="text-center" style={{ fontFamily: "'DM Sans', sans-serif", color: "#457b9d" }}>
            Artikel werden geladen…
          </p>
        )}
        {error && (
          <p className="text-center" style={{ fontFamily: "'DM Sans', sans-serif", color: "#e63946" }}>
            Fehler beim Laden der Artikel.
          </p>
        )}
        {!loading && !error && articles.length === 0 && (
          <p className="text-center" style={{ fontFamily: "'DM Sans', sans-serif", color: "#457b9d" }}>
            Noch keine Artikel veröffentlicht.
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
