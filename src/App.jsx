import React from "react"
import { Routes, Route, Navigate } from "react-router-dom"
import AppNavbar from "./components/AppNavbar"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import CategoryPage from "./pages/CategoryPage"
import ArticlePage from "./pages/ArticlePage"
import Dashboard from "./pages/admin/Dashboard"
import NewArticle from "./pages/admin/NewArticle"
import EditArticle from "./pages/admin/EditArticle"
import Login from "./pages/Login"

export default function App() {
  return (
    <div>
      <AppNavbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/category/:name" element={<CategoryPage />} />
        <Route path="/article/:slug" element={<ArticlePage />} />

        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<Dashboard />} />
        <Route path="/admin/new" element={<NewArticle />} />
        <Route path="/admin/edit/:id" element={<EditArticle />} />

        <Route path="*" element={<div className="container-centered py-5"><h3>Page not found</h3></div>} />
      </Routes>
      <Footer />
    </div>
  )
}