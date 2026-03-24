import { useState, useEffect } from "react";
import { client } from "../lib/sanity";

const ARTICLES_QUERY = `*[_type == "article"] | order(date desc) {
  _id,
  title,
  "slug": slug.current,
  date,
  readTime,
  excerpt,
  color,
  coverImage,
}`;

const ARTICLE_BY_SLUG_QUERY = `*[_type == "article" && slug.current == $slug][0] {
  _id,
  title,
  "slug": slug.current,
  date,
  readTime,
  excerpt,
  body,
  color,
  coverImage,
  images,
}`;

export function useArticles() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    client
      .fetch(ARTICLES_QUERY)
      .then(setArticles)
      .catch(setError)
      .finally(() => setLoading(false));
  }, []);

  return { articles, loading, error };
}

export function useArticle(slug) {
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!slug) return;
    client
      .fetch(ARTICLE_BY_SLUG_QUERY, { slug })
      .then(setArticle)
      .catch(setError)
      .finally(() => setLoading(false));
  }, [slug]);

  return { article, loading, error };
}
