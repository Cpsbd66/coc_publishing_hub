import React, { createContext, useContext, useEffect, useState } from "react"
import { sampleArticles } from "../data/articles"
import { db } from "../firebase"
import {
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
  updateDoc
} from "firebase/firestore"

const ArticlesContext = createContext()

export const useArticles = () => useContext(ArticlesContext)

export function ArticlesProvider({ children }) {
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)

  const colRef = collection(db, "articles")

  useEffect(() => {
    async function load() {
      setLoading(true)
      try {
        const snap = await getDocs(colRef)
        if (!snap.empty) {
          const arr = snap.docs.map(d => ({ id: d.id, ...d.data() }))
          setArticles(arr)
          setLoading(false)
          return
        }
      } catch (e) {
        // Firestore not set up or offline - fallback to sample
      }
      setArticles(sampleArticles)
      setLoading(false)
    }
    load()
    // eslint-disable-next-line
  }, [])

  async function addArticle(article) {
    // optimistic local update or Firestore add
    try {
      await addDoc(colRef, article)
      // re-fetch
      const snap = await getDocs(colRef)
      const arr = snap.docs.map(d => ({ id: d.id, ...d.data() }))
      setArticles(arr)
    } catch (e) {
      // fallback: local push with id
      setArticles(prev => [{ ...article }, ...prev])
    }
  }

  async function updateArticle(id, updated) {
    try {
      await updateDoc(doc(db, "articles", id), updated)
      const snap = await getDocs(colRef)
      const arr = snap.docs.map(d => ({ id: d.id, ...d.data() }))
      setArticles(arr)
    } catch (e) {
      setArticles(prev => prev.map(a => (a.id === id ? { ...a, ...updated } : a)))
    }
  }

  async function removeArticle(id) {
    try {
      await deleteDoc(doc(db, "articles", id))
      const snap = await getDocs(colRef)
      const arr = snap.docs.map(d => ({ id: d.id, ...d.data() }))
      setArticles(arr)
    } catch (e) {
      setArticles(prev => prev.filter(a => a.id !== id))
    }
  }

  return (
    <ArticlesContext.Provider value={{ articles, loading, addArticle, updateArticle, removeArticle }}>
      {children}
    </ArticlesContext.Provider>
  )
}