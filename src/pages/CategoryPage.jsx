import React from "react"
import { useParams } from "react-router-dom"
import { Container, Row, Col } from "reactstrap"
import ArticleCard from "../components/ArticleCard"
import SidebarEvents from "../components/SidebarEvents"
import useArticles from "../hooks/useArticles";

export default function CategoryPage() {
  const { name } = useParams()
  const { articles } = useArticles()
  const selected = decodeURIComponent(name)
  const filtered = articles.filter(a => a.category === selected || (a.tags || []).includes(selected))

  return (
    <Container className="container-centered py-4">
      <h2 className="mb-3">{selected}</h2>
      <Row>
        <Col lg={8}>
          <Row>
            {filtered.map(a => <Col md={6} key={a.id}><ArticleCard article={a} /></Col>)}
          </Row>
        </Col>
        <Col lg={4} className="mt-3 mt-lg-0">
          <SidebarEvents />
        </Col>
      </Row>
    </Container>
  )
}