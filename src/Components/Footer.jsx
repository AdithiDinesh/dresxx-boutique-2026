import { Container, Col, Row } from "react-bootstrap";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-white border-top py-4 mt-auto">
      <Container>
        <Row className="align-items-center gy-2">
          <Col md={6} className="text-center text-md-start">
            <span className="fw-semibold">EstateFinder</span>
            <span className="text-muted small ms-2">
              &copy; {new Date().getFullYear()} Real Estate Property Buying App
            </span>
          </Col>
          <Col md={6} className="text-center text-md-end">
            <div className="d-inline-flex gap-3 small">
              <Link to="/" className="text-decoration-none text-muted">
                Properties
              </Link>
              <Link to="/saved" className="text-decoration-none text-muted">
                Saved
              </Link>
              <Link to="/offers" className="text-decoration-none text-muted">
                My Offers
              </Link>
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
