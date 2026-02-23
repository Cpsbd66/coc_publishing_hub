import React, { useState } from "react"
import { Container, Row, Col, Card, Button } from "reactstrap"
import HeroHeader from "../components/HeroHeader"
import ArticleCard from "../components/ArticleCard"
import SidebarEvents from "../components/SidebarEvents"
import CategoryFilterBar from "../components/CategoryFilterBar"
import useArticles from "../hooks/useArticles"

export default function Home() {
  const { articles } = useArticles()

  const featured = articles.find(a => a.featured)
  const categories = [
    ...new Set(articles.map(a => a.category).filter(Boolean))
  ]

  const [active, setActive] = useState("All")

  const filtered =
    active && active !== "All"
      ? articles.filter(
          a =>
            a.category === active ||
            (a.tags || []).includes(active)
        )
      : articles

  const sampleEvents = [
    { title: "Seminar: Optics", date: "2026-03-05" },
    { title: "Hackathon", date: "2026-04-20" }
  ]

  return (
    <>
      <HeroHeader />

      <Container className="container-centered">
        <CategoryFilterBar
          categories={["All", ...categories]}
          active={active}
          onSelect={c => setActive(c)}
        />

        {/* Featured Article */}
        {featured && (
          <Card className="mb-5 shadow border-0">
            <Row className="g-0">
              <Col md="6">
                <img
                  src={featured.coverImage}
                  className="img-fluid w-100"
                  alt={featured.title}
                />
              </Col>
              <Col
                md="6"
                className="p-4 d-flex flex-column justify-content-center"
              >
                <h2>{featured.title}</h2>
                <p>{featured.description}</p>
                <Button
                  href={`/article/${featured.slug}`}
                  color="dark"
                >
                  Read Featured
                </Button>
              </Col>
            </Row>
          </Card>
        )}

        <Row>
          <Col lg={8}>
            <Row>
              {filtered.map(a => (
                <Col md={6} key={a.id}>
                  <ArticleCard article={a} />
                </Col>
              ))}
            </Row>
          </Col>

          <Col lg={4} className="mt-3 mt-lg-0">
            <div className="sidebar-sticky">
              <SidebarEvents events={sampleEvents} />
            </div>
          </Col>
        </Row>
      </Container>
    </>
  )
}