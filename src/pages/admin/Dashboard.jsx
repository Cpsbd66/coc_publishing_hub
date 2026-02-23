import React from "react"
import { Container, Table, Button } from "reactstrap"
import { useNavigate } from "react-router-dom"
import useArticles from "../../hooks/useArticles";

export default function Dashboard() {
  const { articles, deleteArticle } = useArticles();
  const navigate = useNavigate()

  return (
    <Container className="container-centered py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Admin Dashboard</h3>
        <div>
          <Button color="primary" onClick={() => navigate("/admin/new")}>Add New Article</Button>
        </div>
      </div>

      <Table hover>
        <thead>
          <tr>
            <th>Title</th>
            <th>Category</th>
            <th>Author</th>
            <th>Date</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {articles.map(a => (
            <tr key={a.id}>
              <td>{a.title}</td>
              <td>{a.category}</td>
              <td>{a.author}</td>
              <td>{a.date}</td>
              <td>
                <Button size="sm" color="secondary" className="me-2" onClick={() => navigate(`/admin/edit/${a.id}`)}>Edit</Button>
                <Button size="sm" color="danger" onClick={() => { if (confirm("Delete this article?")) removeArticle(a.id) }}>Delete</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  )
}
