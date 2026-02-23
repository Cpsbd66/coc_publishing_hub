import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc
} from "firebase/firestore";
import { db } from "../firebase";

export default function useArticles() {
  const [articles, setArticles] = useState([]);
  const articlesRef = collection(db, "articles");

  const fetchArticles = async () => {
    const data = await getDocs(articlesRef);
    setArticles(
      data.docs.map((doc) => ({
        ...doc.data(),
        id: doc.id
      }))
    );
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  const addArticle = async (article) => {
    await addDoc(articlesRef, article);
    fetchArticles();
  };

  const updateArticle = async (id, updatedData) => {
    const articleDoc = doc(db, "articles", id);
    await updateDoc(articleDoc, updatedData);
    fetchArticles();
  };

  const deleteArticle = async (id) => {
    const articleDoc = doc(db, "articles", id);
    await deleteDoc(articleDoc);
    fetchArticles();
  };

  return { articles, addArticle, updateArticle, deleteArticle };
}