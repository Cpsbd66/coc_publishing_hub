import {
  Card,
  CardImg,
  CardBody,
  CardTitle,
  CardText,
  Button
} from "reactstrap";
import { Link } from "react-router-dom";

export default function ArticleCard({ article }) {
  return (
    <Card className="article-card h-100 shadow-sm border-0">
      {article.coverImage && (
        <CardImg
          top
          src={article.coverImage}
          alt={article.title}
          style={{ height: "200px", objectFit: "cover" }}
        />
      )}

      <CardBody className="d-flex flex-column">
        <CardTitle tag="h5" className="fw-bold">
          {article.title}
        </CardTitle>

        <CardText className="text-muted small">
          {article.author} • {article.date}
        </CardText>

        <CardText>{article.description}</CardText>

        <Button
          tag={Link}
          to={`/article/${article.slug}`}
          color="primary"
          size="sm"
          className="mt-auto rounded-pill px-3"
        >
          Read More
        </Button>
      </CardBody>
    </Card>
  );
}