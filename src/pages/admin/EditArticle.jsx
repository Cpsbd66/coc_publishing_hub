import React from "react"
import { useNavigate, useParams } from "react-router-dom"
import ArticleForm from "./ArticleForm"
import useArticles from "../../hooks/useArticles";

export default function EditArticle() {
  const { id } = useParams()
  const { articles, updateArticle } = useArticles()
  const navigate = useNavigate()

  const article = articles.find(a => a.id === id)
  if (!article) return <div className="container-centered py-4">Article not found</div>

  async function save(payload) {
    await updateArticle(id, payload)
    navigate("/admin")
  }

  return (
    <div className="container-centered py-4">
      <h4>Edit article</h4>
      <ArticleForm initial={article} onSubmit={save} />
    </div>
  )
}