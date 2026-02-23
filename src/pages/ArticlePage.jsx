import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";

export default function ArticlePage() {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [markdown, setMarkdown] = useState("");

  useEffect(() => {
    const fetchArticle = async () => {
      const snapshot = await getDocs(collection(db, "articles"));
      const articles = snapshot.docs.map(doc => doc.data());
      const found = articles.find(a => a.slug === slug);
      setArticle(found);

      if (found) {
        const res = await fetch(found.contentUrl);
        const text = await res.text();
        setMarkdown(text);
      }
    };

    fetchArticle();
  }, [slug]);

  if (!article) return <p>Loading...</p>;

  return (
    <div className="reading-container container py-5">
      <h1>{article.title}</h1>
      <p className="text-muted">
        {article.author} • {new Date(article.date).toDateString()}
      </p>
      <img
        src={article.coverImage}
        className="img-fluid my-4"
        alt={article.title}
      />
      <ReactMarkdown>{markdown}</ReactMarkdown>
    </div>
  );
}
