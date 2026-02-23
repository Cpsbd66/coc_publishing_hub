import React from "react"
import { useNavigate } from "react-router-dom"
import { v4 as uuidv4 } from "uuid"
import ArticleForm from "./ArticleForm"
import useArticles from "../../hooks/useArticles";

export default function NewArticle() {
  const { addArticle } = useArticles()
  const navigate = useNavigate()

  async function save(payload) {
    const id = uuidv4()
    await addArticle({ id, ...payload })
    navigate("/admin")
  }

  return (
    <div className="container-centered py-4">
      <h4>Add new article</h4>
      <ArticleForm onSubmit={save} />
    </div>
  )
}