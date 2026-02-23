import { Container } from "reactstrap";

export default function HeroHeader() {
  return (
    <section className="hero-section text-center">
      <Container className="main-container">
        <h1 className="display-4 fw-bold">MagHub</h1>
        <p className="lead mt-3">
          A modern publishing space for science, technology & ideas.
        </p>
      </Container>
    </section>
  );
}