import { Link } from "react-router-dom";
import { Card, Container } from "react-bootstrap";
import Header from "../Components/Header";

function PageNotFound() {
  return (
    <>
      <Header />
      <Container className="py-5 text-center">
        <Card className="border-0 shadow-sm mx-auto p-4" style={{ maxWidth: "460px" }}>
          <Card.Body>
            <h1 className="display-6 fw-bold mb-2">404</h1>
            <h2 className="h5 mb-2">Page Not Found</h2>
            <p className="text-muted mb-4">
              The page you are looking for does not exist or has been moved.
            </p>
            <Link to="/" className="btn btn-primary">
              Back to Properties
            </Link>
          </Card.Body>
        </Card>
      </Container>
    </>
  );
}

export default PageNotFound;
