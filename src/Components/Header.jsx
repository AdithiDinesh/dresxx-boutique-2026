import { useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";
import { Badge, Container, Nav, Navbar } from "react-bootstrap";
import { FaBookmark, FaFileSignature, FaHome } from "react-icons/fa";
import { selectSavedIds } from "../redux/slices/propertiesSlice";
import { selectPendingOffersCount } from "../redux/slices/offersSlice";

function Header() {
  const savedIds = useSelector(selectSavedIds);
  const pendingOffersCount = useSelector(selectPendingOffersCount);
  const { pathname } = useLocation();

  return (
    <Navbar
      expand="md"
      bg="white"
      variant="light"
      className="border-bottom shadow-sm sticky-top"
    >
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold d-flex align-items-center gap-2">
          <FaHome className="text-primary" />
          <span>EstateFinder</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-navbar-nav" />
        <Navbar.Collapse id="main-navbar-nav">
          <Nav className="ms-auto align-items-md-center gap-2">
            <Nav.Link
              as={Link}
              to="/"
              active={pathname === "/"}
              className="fw-medium"
            >
              Properties
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/saved"
              active={pathname === "/saved"}
              className="fw-medium d-inline-flex align-items-center gap-1"
            >
              <FaBookmark className="text-warning" />
              <span>Saved</span>
              <Badge bg="secondary" pill>
                {savedIds.length}
              </Badge>
            </Nav.Link>
            <Nav.Link
              as={Link}
              to="/offers"
              active={pathname === "/offers"}
              className="fw-medium d-inline-flex align-items-center gap-1"
            >
              <FaFileSignature className="text-primary" />
              <span>My Offers</span>
              <Badge bg="primary" pill>
                {pendingOffersCount}
              </Badge>
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
